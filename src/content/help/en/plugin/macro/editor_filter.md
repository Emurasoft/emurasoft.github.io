# Editor\_Filter

Filters the document with the specified string and settings. You can use this inline function or explicitly send
the [EE\_FILTER](../message/ee_filter) message.

```cpp
int Editor_Filter( HWND hwnd, LPCWSTR szFilter, int iColumn, UINT64 nFlags,
INT_PTR xBegin, INT_PTR xEnd, int nVisibleLinesAbove = -1, int nVisibleLinesBelow = -1 );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`szFilter`

Specifies a string to search for.

`iColumn`

Specifies the zero-based index of the column of the text you want to search, or -1 if you want to search whole lines, or -2 if you want to specify the beginning and end of the text in characters as `xBegin` and `xEnd`.

`nFlags`

You can specify a combination of the following values.

| Value | Meaning |
| --- | --- |
| FLAG\_FIND\_BOOKMARKED\_ONLY | Matches bookmarked lines only. This flag cannot be combined with FLAG\_FIND\_UNBOOKMARKED\_ONLY. |
| FLAG\_FIND\_CASE | Matches cases. |
| FLAG\_FIND\_CONTINUE | Specifies the EE\_FILTER message called next time should not clear the filter. This filter is not applied immediately after this message is called. This flag is used when you want to create multiple levels of the filter. It is similar to the FLAG\_FIND\_KEEP\_PREVIOUS flag, but since the actual filter is not applied each time the message is called, this method works faster if there are multiple filter levels. |
| FLAG\_FIND\_CR\_LF | Matches lines of which the newline character is CR and LF. This flag must be combined with FLAG\_FIND\_MATCH\_NL. |
| FLAG\_FIND\_CR\_ONLY | Matches lines of which the newline character is CR only. This flag must be combined with FLAG\_FIND\_MATCH\_NL. |
| FLAG\_FIND\_ESCAPE | Uses escape sequences. |
| FLAG\_FIND\_FUZZY | Uses fuzzy matching. Supported on Version 22.0 or later. |
| FLAG\_FIND\_KEEP\_PREVIOUS | Specifies the EE\_FILTER message should not clear the existing filter before applying the new filter. This flag is used when you want to create multiple levels of the filter. |
| FLAG\_FIND\_LOGICAL\_OR | Specifies a logical disjunction (logical OR) to the previous level in case of multiple levels of the filter. Supported on Version 15.0 or later. |
| FLAG\_FIND\_LF\_ONLY | Matches lines of which the newline character is LF only. This flag must be combined with FLAG\_FIND\_MATCH\_NL. |
| FLAG\_FIND\_LINK\_FILE | Specifies `szFilter` is the file path to a linked file that contains multiple search strings divided by newlines. If a tab character is included in a line, the search string is the first string not including the tab character. `szFilter` may be a relative path from the EmEditor install path. It may contain environment variables such as %USERPROFILE%. Supported on Version 21.6 or later. |
| FLAG\_FIND\_MATCH\_NL | Matches specified newline characters. This flag should be combined with FLAG\_FIND\_CR\_LF, FLAG\_FIND\_CR\_ONLY, FLAG\_FIND\_LF\_ONLY, and/or FLAG\_FIND\_NL\_OTHERS. |
| FLAG\_FIND\_NEGATIVE | Excludes the lines that match the specified string. |
| FLAG\_FIND\_NL\_OTHERS | Matches lines without a newline character. These lines includes the last line of the file and very long lines that continue to the next line without a newline character. This flag must be combined with FLAG\_FIND\_MATCH\_NL. |
| FLAG\_FIND\_NUMBER\_RANGE | Matches a number range. This flag cannot be combined with FLAG\_FIND\_ESCAPE or FLAG\_FIND\_REG\_EXP. |
| FLAG\_FIND\_ONLY\_WORD | Searches only words. |
| FLAG\_FIND\_REG\_EXP | Uses a regular expression. |
| FLAG\_FIND\_REMOVE\_LAST | Removes the last added filter level. Supported on Version 14.8 or later. |
| FLAG\_FIND\_UNBOOKMARKED\_ONLY | Matches unbookmarked lines only. This flag cannot be combined with FLAG\_FIND\_BOOKMARKED\_ONLY. |
| FLAG\_FIND\_WHOLE\_STRING | Matches whole strings. |
| FLAG\_FILTER\_BEGIN | Specifies a begin filter. This flag cannot be combined with FLAG\_FILTER\_END. Supported on Version 20.1 or later. |
| FLAG\_FILTER\_END | Specifies an end filter. This flag cannot be combined with FLAG\_FILTER\_BEGIN. Supported on Version 20.1 or later. |

`xBegin`

Specifies the zero-based index of the first character (in logical characters) of the text you want to search in each line, or -1 if you want to search the last characters of the line, the number of which is specified as `xEnd`. The `iColumn` must be -2 to enable this parameter.

`xEnd`

Specifies the zero-based index (in logical characters) of the character after the text you want to search in each line, or -1 if you want to search all the rest of the line. The `iColumn` must be -2 to enable this parameter.

`nVisibleLinesAbove`

Specifies the number of lines to display above each matched line, from 0 to 20. If -1 is specified or this parameter is omitted, the current setting is not changed.

`nVisibleLinesBelow`

Specifies the number of lines to display below each matched line, from 0 to 20. If -1 is specified or this parameter is omitted, the current setting is not changed.

## Return Values

The return value is the number of the lines that match the filter. If no filter remains, for example because the specified string is an empty string and none of FLAG\_FIND\_BOOKMARKED\_ONLY, FLAG\_FIND\_UNBOOKMARKED\_ONLY, FLAG\_FIND\_MATCH\_NL, and FLAG\_FIND\_WHOLE\_STRING is specified, the return value is -1. The return value is also -1 if an error occurs, such as a syntax error of the regular expression. If FLAG\_FIND\_CONTINUE is specified, the return value is 0.

## Examples

The following example displays only the lines that contain `error`, and displays all lines when the plug-in is run again.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const int nFilters = Editor_GetFilter( hwndView, -1, NULL, 0, NULL, NULL, NULL, NULL );
	if( nFilters > 0 ){
		Editor_Filter( hwndView, L"", -1, 0, 0, 0 );   // clears the filter
		return;
	}
	const int nLines = Editor_Filter( hwndView, L"error", -1, 0, 0, 0 );
	WCHAR sz[80];
	swprintf_s( sz, L"%d lines", nLines );
	Editor_SetStatusW( hwndView, sz );
}
```

The code replaces the functions with the same names in `MyPlugin.cpp` of [Your First Plug-in (Tutorial)](../tutorial/first_plugin).

## Version

Supported on EmEditor Professional Version 14.7 or later.
