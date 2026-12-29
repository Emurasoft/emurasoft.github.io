# Editor\_GetFilter

Retrieves the filter strings and settings for the current document. You can use this inline function or explicitly send
the [EE\_GET\_FILTER](../message/ee_get_filter) message.

```cpp
int Editor_GetFilter( HWND hwnd, int iFilter, LPWSTR pszFilter, UINT cchFilter, int* piColumn, DWORD64* pnFlags, INT_PTR* pxBegin, INT_PTR* pxEnd );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`iFilter`

Specifies the zero-based index of the filter level to retrieve. If -1 is specified, the function returns the number of filters, and the other parameters are not used. Otherwise, none of the pointers in the other parameters can be NULL.

`pszFilter`

Specifies a buffer to retrieve the filter string.

`cchFilter`

Specifies the size of the buffer in characters to retrieve the filter string. The buffer must be large enough for the whole string and the terminating null character. The string is not truncated.

`piColumn`

Specifies the pointer to the integer to retrieve the zero-based index of the column of the text where the filter is applied. This index becomes -1 if the whole lines are searched for the filter, or -2 if the range is specified by `pxBegin` and `pxEnd`.

`pnFlags`

Specifies the pointer to the 64-bit integer to retrieve the flags. The retrieved flags can be a combination of the following values. Other bits may also be set. To check a value, use the & operator.

| Value | Meaning |
| --- | --- |
| FLAG\_FIND\_BOOKMARKED\_ONLY | Matches bookmarked lines only. This flag cannot be combined with FLAG\_FIND\_UNBOOKMARKED\_ONLY. |
| FLAG\_FIND\_CASE | Matches cases. |
| FLAG\_FIND\_CR\_LF | Matches lines of which the newline character is CR and LF. This flag must be combined with FLAG\_FIND\_MATCH\_NL. |
| FLAG\_FIND\_CR\_ONLY | Matches lines of which the newline character is CR only. This flag must be combined with FLAG\_FIND\_MATCH\_NL. |
| FLAG\_FIND\_ESCAPE | Uses escape sequences. |
| FLAG\_FIND\_FUZZY | Uses fuzzy matching. Supported on Version 22.0 or later. |
| FLAG\_FIND\_LOGICAL\_OR | Specifies a logical disjunction (logical OR) to the previous level in case of multiple levels of the filter. |
| FLAG\_FIND\_LF\_ONLY | Matches lines of which the newline character is LF only. This flag must be combined with FLAG\_FIND\_MATCH\_NL. |
| FLAG\_FIND\_LINK\_FILE | Specifies `pszFilter` is the file path to a linked file that contains multiple search strings divided by newlines. If a tab character is included in a line, the search string is the first string not including the tab character. `pszFilter` may be a relative path from the EmEditor install path. It may contain environment variables such as %USERPROFILE%. Supported on Version 21.6 or later. |
| FLAG\_FIND\_MATCH\_NL | Matches specified newline characters. This flag should be combined with FLAG\_FIND\_CR\_LF, FLAG\_FIND\_CR\_ONLY, FLAG\_FIND\_LF\_ONLY, and/or FLAG\_FIND\_NL\_OTHERS. |
| FLAG\_FIND\_NEGATIVE | Excludes the lines that match the specified string. |
| FLAG\_FIND\_NL\_OTHERS | Matches lines without a newline character. These lines includes the last line of the file and very long lines that continue to the next line without a newline character. This flag must be combined with FLAG\_FIND\_MATCH\_NL. |
| FLAG\_FIND\_NUMBER\_RANGE | Matches a number range. This flag cannot be combined with FLAG\_FIND\_ESCAPE or FLAG\_FIND\_REG\_EXP. |
| FLAG\_FIND\_ONLY\_WORD | Searches only words. |
| FLAG\_FIND\_REG\_EXP | Uses a regular expression. |
| FLAG\_FIND\_UNBOOKMARKED\_ONLY | Matches unbookmarked lines only. This flag cannot be combined with FLAG\_FIND\_BOOKMARKED\_ONLY. |
| FLAG\_FIND\_WHOLE\_STRING | Matches whole strings. |
| FLAG\_FILTER\_BEGIN | Specifies a begin filter. This flag cannot be combined with FLAG\_FILTER\_END. Supported on Version 20.1 or later. |
| FLAG\_FILTER\_END | Specifies an end filter. This flag cannot be combined with FLAG\_FILTER\_BEGIN. Supported on Version 20.1 or later. |

`pxBegin`

Specifies the pointer to the integer to retrieve the zero-based index of the first character (in logical characters) of the text to be searched in each line. This value is -1 if the last characters of the line are searched, the number of which is retrieved with `pxEnd`.

`pxEnd`

Specifies the pointer to the integer to retrieve the zero-based index (in logical characters) of the character after the text to be searched in each line. This value is -1 if all the rest of the line is searched.

## Return Values

The return value
is TRUE if the iFilter is 0 or larger and the message was successful. The return value is the number of filters if the iFilter is -1. This number includes filters that are not applied, such as a filter whose string remains in the Filter toolbar after the filter was aborted. The return value is 0 if the Filter toolbar has not been created.

## Examples

The following example displays the strings of the current filter.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	std::wstring str = L"Filter:\n";
	const int nFilters = Editor_GetFilter( hwndView, -1, NULL, 0, NULL, NULL, NULL, NULL );
	for( int i = 0; i < nFilters; i++ ){
		WCHAR sz[1024] = { 0 };
		int iColumn = -1;
		DWORD64 nFlags = 0;
		INT_PTR xBegin = 0, xEnd = 0;
		Editor_GetFilter( hwndView, i, sz, _countof( sz ), &iColumn, &nFlags, &xBegin, &xEnd );
		str += sz;
		str += L"\n";
	}
	MessageBoxW( hwndView, str.c_str(), L"My Plug-in", MB_OK );
}
```

The code replaces the functions with the same names in `MyPlugin.cpp` of [Your First Plug-in (Tutorial)](../tutorial/first_plugin).

## Version

Supported on EmEditor Professional Version 16.0 or later.
