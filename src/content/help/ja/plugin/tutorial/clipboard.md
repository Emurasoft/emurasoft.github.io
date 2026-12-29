# クリップボードとその履歴を使用する (チュートリアル)

プラグインでは、文字列をクリップボードにコピーしたり、ユーザーがコピーした文字列を取得したり、EmEditor のクリップボード履歴を使用したりできます。 {{win}}

## コマンドでコピー、貼り付けを行う

選択した文字列をコピーするには `Editor_ExecCommand( hwndView, EEID_EDIT_COPY )`、貼り付けるには `Editor_ExecCommand( hwndView, EEID_EDIT_PASTE )` で、EmEditor のコマンドを実行します。メニューから実行した場合と同じ動作になります。

選択した文字列を変更するだけの場合、クリップボードは必要ありません。[`Editor_GetSelTextW`](../macro/editor_getseltextw) と [`Editor_InsertW`](../macro/editor_insertw) を使用してください。この方法なら、ユーザーのクリップボードの内容は失われません。

## プラグインの文字列をコピーする

次の例では、`C:\Projects\main.cpp(12)` のように、文書のパスと現在の行番号をコピーします。

```cpp
// 文字列をクリップボードにコピーする。別のプログラムがクリップボードを使用しているなどの理由でコピーできない場合は、false を返す。
static bool SetClipboardText( HWND hwnd, const std::wstring& str )
{
	if( !OpenClipboard( hwnd ) )  return false;
	bool bResult = false;
	EmptyClipboard();
	const size_t cb = ( str.length() + 1 ) * sizeof( WCHAR );
	HGLOBAL hData = GlobalAlloc( GMEM_MOVEABLE, cb );
	if( hData != NULL ){
		memcpy( GlobalLock( hData ), str.c_str(), cb );
		GlobalUnlock( hData );
		if( SetClipboardData( CF_UNICODETEXT, hData ) != NULL )  bResult = true;   // 以後、メモリは Windows が管理する
		else GlobalFree( hData );
	}
	CloseClipboard();
	return bResult;
}

void CMyFrame::OnCommand( HWND hwndView )
{
	std::vector<WCHAR> path( 32768 );
	STRING_BUF sb = { path.data(), (UINT)path.size() };
	Editor_Info( hwndView, EI_GET_FILE_NAME_EX, (LPARAM)&sb );
	POINT_PTR pt;
	Editor_GetCaretPos( hwndView, POS_LOGICAL_W, &pt );

	const std::wstring str = std::wstring( path.data() ) + L"(" + std::to_wstring( pt.y + 1 ) + L")";
	Editor_SetStatusW( hwndView, SetClipboardText( hwndView, str ) ? ( L"Copied: " + str ).c_str() : L"The Clipboard is in use." );
}
```

クリップボードはほかのプログラムも使用するため、`OpenClipboard` は失敗することがあります。必ず戻り値を確認し、できるだけ早く `CloseClipboard` を呼び出してください。

## クリップボードの文字列を取得する

次の例では、クリップボードの文字列を 1 行にして貼り付けます。改行は、それぞれ空白に置き換えます。 Windows のプログラムは、クリップボードの改行に CR+LF (`\r\n`) を使用します。

```cpp
// クリップボードの文字列を返す。文字列がない場合は、空の文字列を返す。
static std::wstring GetClipboardText( HWND hwnd )
{
	std::wstring str;
	if( !IsClipboardFormatAvailable( CF_UNICODETEXT ) || !OpenClipboard( hwnd ) )  return str;
	HANDLE hData = GetClipboardData( CF_UNICODETEXT );   // クリップボードが所有しているため、解放しない
	if( hData != NULL ){
		LPCWSTR psz = (LPCWSTR)GlobalLock( hData );
		if( psz != NULL ){
			str = psz;
			GlobalUnlock( hData );
		}
	}
	CloseClipboard();
	return str;
}

void CMyFrame::OnCommand( HWND hwndView )
{
	std::wstring str = GetClipboardText( hwndView );
	for( size_t i = str.find( L"\r\n" ); i != std::wstring::npos; i = str.find( L"\r\n", i ) )  str.replace( i, 2, L" " );
	if( !str.empty() )  Editor_InsertW( hwndView, str.c_str(), true );
}
```

## クリップボード履歴を使用する

EmEditor は、コピーした文字列を 32 個まで保存します。ユーザーは、[\[クリップボードの履歴を表示\] コマンド](../../cmd/edit/clipboard_history)で、その中から 1 つを選択できます。プラグインでは、履歴の各項目を番号で指定します。0 が最も新しい項目です。

次の例では、ユーザーが最後にコピーした 3 つの文字列を、コピーした順に挿入します。

```cpp
// クリップボード履歴の項目を返す。0 が最も新しい項目。
static bool GetClip( HWND hwndView, UINT iPos, std::wstring& str )
{
	UINT nFlags = 0;
	const UINT nSize = Editor_GetClip( hwndView, NULL, 0, iPos, &nFlags );
	if( nSize == (UINT)-1 )  return false;   // 指定した項目はない
	std::vector<WCHAR> buf( nSize );
	nFlags = 0;
	Editor_GetClip( hwndView, buf.data(), nSize, iPos, &nFlags );
	str = buf.data();
	return true;
}

void CMyFrame::OnCommand( HWND hwndView )
{
	std::wstring strAll;
	for( UINT i = 3; i-- > 0; ){   // 3 つの項目のうち、最も古いものから処理する
		std::wstring str;
		if( GetClip( hwndView, i, str ) )  strAll += str + L"\n";
	}
	Editor_InsertW( hwndView, strAll.c_str(), true );
}
```

[`Editor_InsertClip`](../macro/editor_insertclip) は、項目を追加します。位置に 0 を指定すると、文字列はクリップボードにもコピーされます。次の例では、選択した行のうち、空でない行をそれぞれ履歴に追加します。その後、ユーザーは各行を別々の場所に挿入できます。カーソルを移動して [\[クリップボード リングの回転\] コマンド](../../cmd/edit/paste_history)を実行する操作を繰り返すと、そのたびに次の行が挿入されます。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const UINT_PTR nSize = Editor_GetSelTextW( hwndView, 0, NULL );
	if( nSize <= 1 )  return;   // 何も選択されていない
	std::vector<WCHAR> buf( nSize );
	Editor_GetSelTextW( hwndView, nSize, buf.data() );

	std::vector<std::wstring> aLines;
	WCHAR* pNext = NULL;
	for( WCHAR* p = wcstok_s( buf.data(), L"\r\n", &pNext ); p != NULL; p = wcstok_s( NULL, L"\r\n", &pNext ) ){
		aLines.push_back( p );
	}
	for( size_t i = aLines.size(); i-- > 0; ){   // 最初の行を最後に追加するため、最初の行が最も新しい項目になる
		Editor_InsertClip( hwndView, aLines[i].c_str(), 0, SEL_TYPE_CHAR );
	}
}
```

- 指定した位置に既に同じ文字列がある場合、`Editor_InsertClip` は何も行いません。
- 履歴が空の場合、`Editor_GetClip` は、位置に `(UINT)-1` (クリップボード自体) を指定しても -1 を返します。どのような場合でもクリップボードの文字列を取得できるようにするには、上の例の `GetClipboardText` 関数を使用してください。
- 履歴には、パスワードなどの個人的な文字列が含まれている場合があります。履歴を保存したり、外部のサービスに送信したりしないでください。

## 関連項目

- [Editor\_GetClip](../macro/editor_getclip)
- [Editor\_InsertClip](../macro/editor_insertclip)
- [CLIP\_INFO](../structure/clip_info)
- [文字列を取得、変更する (チュートリアル)](text)
