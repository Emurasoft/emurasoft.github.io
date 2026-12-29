# 剪貼簿和剪貼簿歷史記錄 (教學)

外掛程式可以將文字複製到剪貼簿、讀取使用者複製的文字，以及使用 EmEditor 的剪貼簿歷史記錄。 {{win}}

## 使用命令複製和貼上

若要複製選取的文字或貼上文字，請執行 EmEditor 的命令：`Editor_ExecCommand( hwndView, EEID_EDIT_COPY )` 和 `Editor_ExecCommand( hwndView, EEID_EDIT_PASTE )`。這些命令的作用與功能表相同。

如果只想變更選取的文字，則不需要剪貼簿。請使用 [`Editor_GetSelTextW`](../macro/editor_getseltextw) 和 [`Editor_InsertW`](../macro/editor_insertw)。這樣一來，使用者就不會失去剪貼簿中的內容。

## 複製外掛程式產生的文字

以下範例會複製文件的路徑和目前的行號，例如 `C:\Projects\main.cpp(12)`。

```cpp
// 將文字放入剪貼簿。如果無法放入，例如其他程式正在使用剪貼簿，則傳回 false。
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
		if( SetClipboardData( CF_UNICODETEXT, hData ) != NULL )  bResult = true;   // 記憶體現在由 Windows 管理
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

其他程式也會使用剪貼簿，因此 `OpenClipboard` 可能會失敗。請務必檢查傳回值，並儘快呼叫 `CloseClipboard`。

## 讀取剪貼簿中的文字

以下範例會將剪貼簿中的文字貼上為一行。每個換行字元都會取代為空格。Windows 程式在剪貼簿中使用 CR+LF (`\r\n`) 作為換行字元。

```cpp
// 傳回剪貼簿中的文字。如果剪貼簿不包含文字，則傳回空字串。
static std::wstring GetClipboardText( HWND hwnd )
{
	std::wstring str;
	if( !IsClipboardFormatAvailable( CF_UNICODETEXT ) || !OpenClipboard( hwnd ) )  return str;
	HANDLE hData = GetClipboardData( CF_UNICODETEXT );   // 屬於剪貼簿：請勿釋放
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

## 使用剪貼簿歷史記錄

EmEditor 最多會保留最近複製的 32 個文字。使用者可以使用 [**顯示剪貼簿記錄** 命令](../../cmd/edit/clipboard_history)選擇其中一個。在外掛程式中，每個項目都有編號，0 是最新的項目。

以下範例會依照複製的順序，插入使用者最近複製的三個文字。

```cpp
// 傳回剪貼簿歷史記錄的項目。0 是最新的項目。
static bool GetClip( HWND hwndView, UINT iPos, std::wstring& str )
{
	UINT nFlags = 0;
	const UINT nSize = Editor_GetClip( hwndView, NULL, 0, iPos, &nFlags );
	if( nSize == (UINT)-1 )  return false;   // 沒有這個項目
	std::vector<WCHAR> buf( nSize );
	nFlags = 0;
	Editor_GetClip( hwndView, buf.data(), nSize, iPos, &nFlags );
	str = buf.data();
	return true;
}

void CMyFrame::OnCommand( HWND hwndView )
{
	std::wstring strAll;
	for( UINT i = 3; i-- > 0; ){   // 從三個項目中最舊的開始
		std::wstring str;
		if( GetClip( hwndView, i, str ) )  strAll += str + L"\n";
	}
	Editor_InsertW( hwndView, strAll.c_str(), true );
}
```

[`Editor_InsertClip`](../macro/editor_insertclip) 會新增項目。如果位置是 0，文字也會放入剪貼簿。以下範例會將選取的每個非空白行新增到歷史記錄。之後，使用者可以將這些行插入不同的位置：移動游標，執行 [**循環貼上** 命令](../../cmd/edit/paste_history)，然後重複此操作。每次執行時，該命令都會插入下一行。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const UINT_PTR nSize = Editor_GetSelTextW( hwndView, 0, NULL );
	if( nSize <= 1 )  return;   // 未選取任何內容
	std::vector<WCHAR> buf( nSize );
	Editor_GetSelTextW( hwndView, nSize, buf.data() );

	std::vector<std::wstring> aLines;
	WCHAR* pNext = NULL;
	for( WCHAR* p = wcstok_s( buf.data(), L"\r\n", &pNext ); p != NULL; p = wcstok_s( NULL, L"\r\n", &pNext ) ){
		aLines.push_back( p );
	}
	for( size_t i = aLines.size(); i-- > 0; ){   // 最後才新增第一行，因此第一行是最新的項目
		Editor_InsertClip( hwndView, aLines[i].c_str(), 0, SEL_TYPE_CHAR );
	}
}
```

- 如果該位置已經有相同的文字，`Editor_InsertClip` 不會執行任何動作。
- 如果歷史記錄是空的，`Editor_GetClip` 會傳回 -1，即使位置是 `(UINT)-1` (剪貼簿本身) 也一樣。若要在任何情況下都能讀取剪貼簿，請使用上述範例的 `GetClipboardText` 函式。
- 歷史記錄可能包含密碼和其他私人文字。請不要儲存歷史記錄，也不要將其傳送到任何服務。

## 另請參閱

- [Editor\_GetClip](../macro/editor_getclip)
- [Editor\_InsertClip](../macro/editor_insertclip)
- [CLIP\_INFO](../structure/clip_info)
- [讀取和變更文字 (教學)](text)
