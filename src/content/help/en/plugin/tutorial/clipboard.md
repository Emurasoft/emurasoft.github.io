# Clipboard and Clipboard History (Tutorial)

A plug-in can copy text to the Clipboard, read the text that the user copied, and use the Clipboard history of EmEditor. {{win}}

## Copy and Paste with Commands

To copy the selected text, or to paste, run the commands of EmEditor: `Editor_ExecCommand( hwndView, EEID_EDIT_COPY )` and `Editor_ExecCommand( hwndView, EEID_EDIT_PASTE )`. They do the same as the menu.

If you only want to change the selected text, you do not need the Clipboard. Use [`Editor_GetSelTextW`](../macro/editor_getseltextw) and [`Editor_InsertW`](../macro/editor_insertw). Then the user does not lose what is on the Clipboard.

## Copy a Text of the Plug-in

The following example copies the path of the document and the number of the current line, for example `C:\Projects\main.cpp(12)`.

```cpp
// Puts a text on the Clipboard. Returns false if it is not possible, for example if another program is using the Clipboard.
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
		if( SetClipboardData( CF_UNICODETEXT, hData ) != NULL )  bResult = true;   // Windows owns the memory now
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

Other programs also use the Clipboard, so `OpenClipboard` can fail. Always check the return value, and call `CloseClipboard` as soon as possible.

## Read the Text on the Clipboard

The following example pastes the text on the Clipboard as one line. It replaces each newline with a space. Windows programs use CR+LF (`\r\n`) for the newlines on the Clipboard.

```cpp
// Returns the text of the Clipboard, or an empty string if it contains no text.
static std::wstring GetClipboardText( HWND hwnd )
{
	std::wstring str;
	if( !IsClipboardFormatAvailable( CF_UNICODETEXT ) || !OpenClipboard( hwnd ) )  return str;
	HANDLE hData = GetClipboardData( CF_UNICODETEXT );   // belongs to the Clipboard: do not free it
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

## Use the Clipboard History

EmEditor keeps up to 32 texts that were copied. The user selects one of them with the [**Show Clipboard History** command](../../cmd/edit/clipboard_history). In a plug-in, each entry has a number, and 0 is the newest entry.

The following example inserts the last three texts that the user copied, in the order in which they were copied.

```cpp
// Returns an entry of the Clipboard history. 0 is the newest entry.
static bool GetClip( HWND hwndView, UINT iPos, std::wstring& str )
{
	UINT nFlags = 0;
	const UINT nSize = Editor_GetClip( hwndView, NULL, 0, iPos, &nFlags );
	if( nSize == (UINT)-1 )  return false;   // there is no such entry
	std::vector<WCHAR> buf( nSize );
	nFlags = 0;
	Editor_GetClip( hwndView, buf.data(), nSize, iPos, &nFlags );
	str = buf.data();
	return true;
}

void CMyFrame::OnCommand( HWND hwndView )
{
	std::wstring strAll;
	for( UINT i = 3; i-- > 0; ){   // the oldest of the three entries first
		std::wstring str;
		if( GetClip( hwndView, i, str ) )  strAll += str + L"\n";
	}
	Editor_InsertW( hwndView, strAll.c_str(), true );
}
```

[`Editor_InsertClip`](../macro/editor_insertclip) adds an entry. If the position is 0, the text is also put on the Clipboard. The following example adds each selected line that is not empty to the history. The user can then insert the lines at different places: move the cursor, run the [**Cycle Clipboard Ring** command](../../cmd/edit/paste_history), and repeat this. Each time, the command inserts the next line.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const UINT_PTR nSize = Editor_GetSelTextW( hwndView, 0, NULL );
	if( nSize <= 1 )  return;   // nothing is selected
	std::vector<WCHAR> buf( nSize );
	Editor_GetSelTextW( hwndView, nSize, buf.data() );

	std::vector<std::wstring> aLines;
	WCHAR* pNext = NULL;
	for( WCHAR* p = wcstok_s( buf.data(), L"\r\n", &pNext ); p != NULL; p = wcstok_s( NULL, L"\r\n", &pNext ) ){
		aLines.push_back( p );
	}
	for( size_t i = aLines.size(); i-- > 0; ){   // the first line is added last, so it is the newest entry
		Editor_InsertClip( hwndView, aLines[i].c_str(), 0, SEL_TYPE_CHAR );
	}
}
```

- If the text at this position is already the same, `Editor_InsertClip` does nothing.
- If the history is empty, `Editor_GetClip` returns -1, also for the position `(UINT)-1` (the Clipboard itself). To read the Clipboard in all cases, use the function `GetClipboardText` of the example above.
- The history can contain passwords and other private texts. Do not save it, and do not send it to a service.

## See Also

- [Editor\_GetClip](../macro/editor_getclip)
- [Editor\_InsertClip](../macro/editor_insertclip)
- [CLIP\_INFO](../structure/clip_info)
- [Reading and Changing Text (Tutorial)](text)
