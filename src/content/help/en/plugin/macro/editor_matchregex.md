# Editor\_MatchRegex

Determines whether a string matches a specified regular expression. You can use this inline function or explicitly send the [EE\_MATCH\_REGEX](../message/ee_match_regex) message.

```cpp
int Editor_MatchRegex( HWND hwnd, MATCH_REGEX_INFO_EX* pMatchRegexInfo );
int Editor_MatchRegex( HWND hwnd, MATCH_REGEX_INFO* pMatchRegexInfo );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`pMatchRegexInfo`

Pointer to the [MATCH\_REGEX\_INFO\_EX structure](../structure/match_regex_info_ex) or [MATCH\_REGEX\_INFO structure](../structure/match_regex_info).

## Return Values

If the whole string matches the specified regular expression, the return value is TRUE. If only a part of the string matches, or the string does not match, the return value is FALSE. If the regular expression has a syntax error or another fatal error occurs,
the return value is negative.

## Examples

The following example checks whether the current line is a date such as `2026-12-28`.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	POINT_PTR pt;
	Editor_GetCaretPos( hwndView, POS_LOGICAL_W, &pt );
	GET_LINE_INFO gli = { 0 };
	gli.flags = FLAG_LOGICAL;
	gli.yLine = pt.y;
	gli.cch = Editor_GetLineW( hwndView, &gli, NULL );
	std::vector<WCHAR> buf( gli.cch + 1 );
	Editor_GetLineW( hwndView, &gli, buf.data() );

	MATCH_REGEX_INFO_EX mri = { 0 };
	mri.cbSize = sizeof( mri );
	mri.nFlags = FLAG_FIND_CASE;
	mri.pszRegex = L"^\\d{4}-\\d{2}-\\d{2}$";
	mri.pszText = buf.data();
	const int nResult = Editor_MatchRegex( hwndView, &mri );
	MessageBoxW( hwndView, nResult > 0 ? L"This is a date." : L"This is not a date.", L"My Plug-in", MB_OK );
}
```

The code replaces the functions with the same names in `MyPlugin.cpp` of [Your First Plug-in (Tutorial)](../tutorial/first_plugin).

## Version

Supported on Version 6.00 or later.
