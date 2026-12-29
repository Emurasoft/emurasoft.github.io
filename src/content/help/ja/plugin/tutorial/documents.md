# 文書とファイルを処理する (チュートリアル)

EmEditor のウィンドウには、タブごとに 1 つずつ、複数の文書を開くことができます。`hwndView` だけを指定する関数は、アクティブな文書を対象とします。名前に「Doc」が付く関数は、任意の文書を対象にできます。 {{win}}

## ウィンドウのすべての文書

次の例では、開いているすべての文書のパスを表示します。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	std::wstring str;
	const int nDocs = (int)Editor_Info( hwndView, EI_GET_DOC_COUNT, FLAG_REAL_DOC_INDEX );
	for( int i = 0; i < nDocs; i++ ){
		HEEDOC hDoc = (HEEDOC)Editor_Info( hwndView, EI_INDEX_TO_DOC_REAL, i );
		WCHAR szPath[MAX_PATH] = { 0 };
		Editor_DocInfoEx( hwndView, hDoc, EI_GET_FILE_NAMEW, (LPARAM)szPath );
		str += szPath;
		str += L"\n";
	}
	MessageBoxW( hwndView, str.c_str(), L"My Plug-in", MB_OK );
}
```

文書を指定する方法は、インデックスとハンドル (`HEEDOC`) の 2 つです。インデックスは、ユーザーがタブを移動したり閉じたりすると変わります。ハンドルは文書が閉じられるまで変わらないため、後で文書を使用する場合は、ハンドルを保存しておいてください。

## 文書の情報

次の例では、文書のパス、エンコード、改行コードを表示します。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR szPath[MAX_PATH] = { 0 };
	Editor_Info( hwndView, EI_GET_FILE_NAMEW, (LPARAM)szPath );
	const int nCP = (int)Editor_Info( hwndView, EI_GET_ENCODE, 0 );
	const int nNewline = (int)Editor_Info( hwndView, EI_GET_NEWLINE_CODE, 0 );

	LPCWSTR pszNewline = L"mixed";
	if( nNewline == FLAG_CR_AND_LF )  pszNewline = L"CR+LF";
	if( nNewline == FLAG_CR_ONLY )  pszNewline = L"CR";
	if( nNewline == FLAG_LF_ONLY )  pszNewline = L"LF";

	WCHAR sz[MAX_PATH + 100];
	swprintf_s( sz, L"Path: %s\nEncoding: %d\nNewline: %s", szPath, nCP, pszNewline );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

`Editor_Info` と `Editor_DocInfoEx` には、ほかにも多くのコマンドがあります。たとえば、文書のエンコードを取得、設定したり、改行コードや書き換え禁止の状態を取得したりできます。すべてのコマンドについては、[EE\_INFO](../message/ee_info)を参照してください。

## ファイルを開く、保存する

次の例では、Windows の `hosts` ファイルを UTF-8 として開きます。エンコードの検出も行います。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR szPath[MAX_PATH];
	GetSystemDirectoryW( szPath, _countof( szPath ) );
	wcscat_s( szPath, L"\\drivers\\etc\\hosts" );

	LOAD_FILE_INFO_EX lfi = { 0 };
	lfi.cbSize = sizeof( lfi );
	lfi.nCP = CODEPAGE_UTF8;
	lfi.bDetectUnicode = TRUE;
	lfi.bDetectUTF8 = TRUE;
	lfi.nFlags = LFI_ALLOW_NEW_WINDOW;   // 必要に応じて新しいタブまたはウィンドウでファイルを開く
	if( !Editor_LoadFileW( hwndView, &lfi, szPath ) ){
		MessageBoxW( hwndView, L"The file could not be opened.", L"My Plug-in", MB_OK | MB_ICONSTOP );
	}
}
```

次の例では、文書のコピーを `Temp` フォルダーに保存します。文書の名前は変わりません。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR szPath[MAX_PATH];
	GetTempPathW( _countof( szPath ), szPath );
	wcscat_s( szPath, L"copy.txt" );   // GetTempPathW() は末尾に円記号 (バックスラッシュ) を付ける
	if( !Editor_SaveFileW( hwndView, FALSE, szPath ) ){
		MessageBoxW( hwndView, L"The copy could not be saved.", L"My Plug-in", MB_OK | MB_ICONSTOP );
	}
}
```

## 関連項目

- [Editor\_DocInfoEx](../macro/editor_docinfoex)
- [Editor\_EditTemp](../macro/editor_edittemp)
- [イベントに応答する (チュートリアル)](events)
- [エンコードと改行コードを処理する (チュートリアル)](encoding)
