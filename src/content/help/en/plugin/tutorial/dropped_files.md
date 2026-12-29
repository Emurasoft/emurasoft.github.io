# Dropped Files (Tutorial)

When the user drops files onto the window, EmEditor opens them. A plug-in can do something else with them, for example insert their paths. {{win}}

## Take the Files Instead of EmEditor

Two functions work together:

1. EmEditor asks each plug-in with `UseDroppedFiles`. If one plug-in returns TRUE, EmEditor does not open the files.
2. Then EmEditor sends `EVENT_DROPPED`. `Editor_GetDroppedFile` returns the paths.

The following example inserts the paths while the plug-in is turned on. The user turns it on and off with the menu.

```cpp
static bool s_bInsertPaths = false;

void CMyFrame::OnCommand( HWND hwndView )
{
	s_bInsertPaths = !s_bInsertPaths;
}

BOOL CMyFrame::QueryStatus( HWND hwndView, LPBOOL pbChecked )
{
	*pbChecked = s_bInsertPaths;
	return TRUE;
}

BOOL CMyFrame::UseDroppedFiles( HWND hwndView )
{
	return s_bInsertPaths;   // TRUE: EmEditor does not open the files
}

void CMyFrame::OnEvents( HWND hwndView, UINT nEvent, LPARAM lParam )
{
	if( !( nEvent & EVENT_DROPPED ) || !s_bInsertPaths )  return;

	std::wstring str;
	const UINT nCount = Editor_GetDroppedFile( hwndView, -1, NULL );
	for( UINT i = 0; i < nCount; i++ ){
		WCHAR szPath[MAX_PATH] = { 0 };
		if( Editor_GetDroppedFile( hwndView, i, szPath ) ){
			str += szPath;
			str += L"\n";
		}
	}
	Editor_InsertStringW( hwndView, str.c_str(), true );
}
```

Add this line to the class, in place of the function `UseDroppedFiles` that returns FALSE:

```cpp
BOOL UseDroppedFiles( HWND hwndView );
```

`EVENT_DROPPED` also comes if `UseDroppedFiles` returns FALSE. In this case, EmEditor opens the files as well.

## Take Only Some of the Files

`UseDroppedFiles` cannot see the paths, so the decision is for all files. If your plug-in needs only some of them, open the others yourself.

The following example inserts images as links in Markdown, and opens all other files.

```cpp
static bool IsImage( LPCWSTR pszPath )
{
	const std::wstring str = pszPath;
	const size_t i = str.rfind( L'.' );
	return i != std::wstring::npos && ( _wcsicmp( str.c_str() + i, L".png" ) == 0 || _wcsicmp( str.c_str() + i, L".jpg" ) == 0 );
}

BOOL CMyFrame::UseDroppedFiles( HWND hwndView )
{
	return TRUE;
}

void CMyFrame::OnEvents( HWND hwndView, UINT nEvent, LPARAM lParam )
{
	if( !( nEvent & EVENT_DROPPED ) )  return;

	const UINT nCount = Editor_GetDroppedFile( hwndView, -1, NULL );
	std::vector<std::wstring> aOthers;
	for( UINT i = 0; i < nCount; i++ ){
		WCHAR szPath[MAX_PATH] = { 0 };
		if( !Editor_GetDroppedFile( hwndView, i, szPath ) )  continue;
		if( IsImage( szPath ) ){
			const std::wstring str = std::wstring( L"![](" ) + szPath + L")\n";
			Editor_InsertStringW( hwndView, str.c_str(), true );
		}
		else {
			aOthers.push_back( szPath );
		}
	}
	for( const std::wstring& str : aOthers ){   // the plug-in must open the other files itself
		LOAD_FILE_INFO_EX lfi = { 0 };
		lfi.cbSize = sizeof( lfi );
		lfi.nCP = CODEPAGE_UTF8;
		lfi.bDetectUnicode = TRUE;
		lfi.bDetectUTF8 = TRUE;
		lfi.nFlags = LFI_ALLOW_NEW_WINDOW;
		Editor_LoadFileW( hwndView, &lfi, str.c_str() );
	}
}
```

## See Also

- [Editor\_GetDroppedFile](../macro/editor_getdroppedfile)
- [EP\_USE\_DROPPED\_FILES](../plugin_message/ep_use_dropped_files)
- [Responding to Events (Tutorial)](events)
