# Editor\_BatchFindReplace

Searches or replaces multiple strings. You can use this inline function or explicitly send the [EE\_FIND\_REPLACE](../message/ee_find_replace) message.

```cpp
HRESULT Editor_BatchFindReplace( HWND hwnd, FIND_REPLACE_INFO* pBatchArray, UINT nBatchCount, UINT64 nBatchFlags, UINT64* pnTotalCount );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`pBatchArray`

Pointer to the array of [FIND\_REPLACE\_INFO structure](../structure/find_replace_info). If `pszReplace` of the first structure is NULL, the strings are only searched for. Otherwise, the strings are replaced, and FLAG\_REPLACE\_ALL must be specified in `nBatchFlags`. If `pszReplace` of another structure is NULL, the string is replaced with an empty string. `pszFind` cannot be NULL in any structure.

`nBatchCount`

Specifies the number of FIND\_REPLACE\_INFO structures specified in `pBatchArray` parameter.

`nBatchFlags`

\[in\] Specifies a combination of the following values.

| Value | Meaning |
| --- | --- |
| FLAG\_FIND\_AROUND | Moves to start/end of the text. |
| FLAG\_FIND\_BOL | The regular expression ‘^’ can match the beginning of the selection. |
| FLAG\_FIND\_BOOKMARK | Sets bookmarks on lines where the string is matched. |
| FLAG\_FIND\_COUNT | Counts the occurrences of the matched string. |
| FLAG\_FIND\_COUNT\_FREQUENCY | Creates a table of frequent strings from the Extract results. Must be combined with FLAG\_FIND\_EXTRACT and either FLAG\_FIND\_LINE\_ONLY or FLAG\_FIND\_MATCHED\_ONLY. Window Tabs must be enabled. |
| FLAG\_FIND\_EMBEDDED\_NL | Matches embedded newlines in CSV documents and does not match other newlines. |
| FLAG\_FIND\_EOL | The regular expression ‘$’ can match the end of the selection. |
| FLAG\_FIND\_EXTRACT | Extracts matched lines to a new document. |
| FLAG\_FIND\_FILENAMES\_ONLY | Extracts only file names. Must be combined with FLAG\_FIND\_EXTRACT. Cannot be combined with FLAG\_FIND\_LINE\_ONLY or FLAG\_FIND\_MATCHED\_ONLY. |
| FLAG\_FIND\_LINE\_ONLY | Extracts only the whole lines containing the searched string. This has the same value as FLAG\_FIND\_OUTPUT\_DISPLAY. Must be combined with FLAG\_FIND\_EXTRACT. |
| FLAG\_FIND\_MATCHED\_ONLY | Extracts only the matched strings. Must be combined with FLAG\_FIND\_EXTRACT. |
| FLAG\_FIND\_FUZZY | Uses fuzzy matching. Supported on Version 22.0 or later. |
| FLAG\_FIND\_LOOKAROUND | Looks around during selection only regular-expression searches. |
| FLAG\_FIND\_MULTI | Performs **Bulk Find/Replace All**. If this is not specified, performs **Batch Find/Replace All**. Supported on Version 21.7 or later. |
| FLAG\_FIND\_NEXT | Searches the string downward from the cursor position. If this flag is not set, searches the string upward. |
| FLAG\_FIND\_NO\_PROMPT | Suppresses displaying a dialog box even if no string is found. |
| FLAG\_FIND\_OPEN\_DOC | Searches all open documents in the same frame window. |
| FLAG\_FIND\_OUTPUT | Displays the Extract results as a list in the Output Bar. Must combine with FLAG\_FIND\_EXTRACT. |
| FLAG\_FIND\_REGEX\_BOOST | Uses Boost.Regex as the regular expression engine. |
| FLAG\_FIND\_REGEX\_ONIGMO | Uses Onigmo as the regular expression engine, using the Ruby syntax. |
| FLAG\_FIND\_REGEX\_ONIGMO\_PERL | Uses Onigmo as the regular expression engine, using the Perl syntax. Supported on Version 24.4 or later. |
| FLAG\_FIND\_SEPARATE\_CRLF | Treats CR and LF separately. |
| FLAG\_FIND\_SEL\_ONLY | Searches only in the selection. |
| FLAG\_FIND\_SELECT\_ALL | Selects all matched strings. |
| FLAG\_REPLACE\_ALL | Replaces all occurrences. |
| FLAG\_REPLACE\_SEL\_ONLY | Replaces only in the selection when specified with FLAG\_REPLACE\_ALL. |

`pnTotalCount`

\[out\] Specifies a pointer to the variable that receives the number of occurrences when nBatchFlags includes FLAG\_FIND\_COUNT, FLAG\_FIND\_BOOKMARK, FLAG\_FIND\_SELECT\_ALL, FLAG\_FIND\_EXTRACT, or FLAG\_REPLACE\_ALL. This parameter can be NULL. The variable is not changed if the function fails.

## Return Values

Returns S\_OK if the searched string is found, S\_FALSE if not found. However, if FLAG\_REPLACE\_ALL, FLAG\_FIND\_COUNT, FLAG\_FIND\_SELECT\_ALL, FLAG\_FIND\_BOOKMARK, or FLAG\_FIND\_EXTRACT is specified, S\_OK is returned even if the string is not found. Check the number of matches instead. The return value is a negative value if an error occurs. The negative value includes E\_ABORT if a user cancels the search, and E\_FAIL if a fatal error occurs. E\_FAIL is also returned if the `cbSize` member of a structure is not valid, or if a batch replace is specified without FLAG\_REPLACE\_ALL. E\_INVALIDARG is returned if the specified flags cannot be used together. E\_INVALIDARG is also returned if FLAG\_FIND\_SELECT\_ALL is specified and multiple selections are disabled. E\_NO\_SELECTION is returned if FLAG\_FIND\_SEL\_ONLY is specified and nothing is selected. In Fast View mode, if a string to replace with is specified, the return value is E\_NOTIMPL unless editing is enabled. E\_NOTIMPL is also returned if FLAG\_FIND\_INSERT\_COLUMN, FLAG\_FIND\_NUMBER\_RANGE, FLAG\_FIND\_FUZZY, or FLAG\_FIND\_LINK\_FILE is specified.

## Examples

The following example replaces three words at once.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	LPCWSTR aPairs[][2] = {
		{ L"colour", L"color" },
		{ L"centre", L"center" },
		{ L"grey", L"gray" },
	};
	FIND_REPLACE_INFO aInfo[_countof( aPairs )] = { 0 };
	for( int i = 0; i < _countof( aPairs ); i++ ){
		aInfo[i].cbSize = sizeof( FIND_REPLACE_INFO );
		aInfo[i].nFlags = FLAG_FIND_CASE | FLAG_FIND_ONLY_WORD;
		aInfo[i].pszFind = aPairs[i][0];
		aInfo[i].pszReplace = aPairs[i][1];
	}
	UINT64 nCount = 0;
	Editor_BatchFindReplace( hwndView, aInfo, _countof( aInfo ), FLAG_REPLACE_ALL | FLAG_FIND_NO_PROMPT, &nCount );

	WCHAR sz[80];
	swprintf_s( sz, L"%llu words were replaced.", nCount );
	Editor_SetStatusW( hwndView, sz );
}
```

The code replaces the functions with the same names in `MyPlugin.cpp` of [Your First Plug-in (Tutorial)](../tutorial/first_plugin).

## Version

Supported on Version 19.9 or later.
