# Editor\_FindRegex

Searches a string for a regular expression. You can use this inline function or explicitly send the [EE\_FIND\_REGEX](../message/ee_find_regex) message.

```cpp
BOOL Editor_FindRegex( HWND hwnd, FIND_REGEX_INFO_EX* pFindRegexInfo );
BOOL Editor_FindRegex( HWND hwnd, FIND_REGEX_INFO* pFindRegexInfo );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`pFindRegexInfo`

Pointer to the [FIND\_REGEX\_INFO\_EX structure](../structure/find_regex_info_ex) or [FIND\_REGEX\_INFO structure](../structure/find_regex_info).

## Return Values

If a string that matches the specified regular expression is found, the return value is TRUE. If the specified regular expression is not found, the return value is FALSE. If the regular expression has a syntax error or another fatal error
occurs, the return value is negative.

## Examples

The following example displays all numbers in the selected text.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const UINT_PTR nSize = Editor_GetSelTextW( hwndView, 0, NULL );
	if( nSize <= 1 )  return;   // nothing is selected
	std::vector<WCHAR> buf( nSize );
	Editor_GetSelTextW( hwndView, nSize, buf.data() );

	std::wstring str;
	LPCWSTR pszStart = NULL, pszEnd = NULL, pszNext = buf.data();
	do {
		FIND_REGEX_INFO fri = { 0 };
		fri.cbSize = sizeof( fri );
		fri.pszRegex = L"\\d+";
		fri.pszText = pszNext;
		fri.ppszStart = &pszStart;
		fri.ppszEnd = &pszEnd;
		fri.ppszNext = &pszNext;
		if( Editor_FindRegex( hwndView, &fri ) <= 0 )  break;   // not found, or an error
		str.append( pszStart, pszEnd );
		str += L"\n";
	} while( pszNext != NULL && *pszNext );
	MessageBoxW( hwndView, str.c_str(), L"My Plug-in", MB_OK );
}
```

The code replaces the functions with the same names in `MyPlugin.cpp` of [Your First Plug-in (Tutorial)](../tutorial/first_plugin).

## Version

Supported on Version 6.00 or later.
