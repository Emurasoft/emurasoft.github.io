# Editor\_Compare

Compares two files. You can use this inline function or explicitly send
the [EE\_COMPARE](../message/ee_compare) message.

```cpp
int Editor_Compare( HWND hwnd, UINT nFlags, LPCWSTR pszDocument1, LPCWSTR pszDocument2, LPCWSTR pszResultFileName );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`nFlags`

Specifies a combination of the following values.

| Value | Meaning |
| --- | --- |
| COMPARE\_GENERATE\_REPORT | Generates a report file. A file path must be specified in `pszResultFileName`. If the two documents are identical, no report file is created. |
| COMPARE\_IGNORE\_CASE | Ignores case. |
| COMPARE\_IGNORE\_COMMENT | Ignores text marked as a comment by the configuration. |
| COMPARE\_IGNORE\_CRLF | Ignores differences in newline characters. |
| COMPARE\_IGNORE\_EMBEDDED\_SPACE | Ignores spaces within the first and last non-whitespace characters within a line. |
| COMPARE\_IGNORE\_ENCODING | Ignores encoding difference. |
| COMPARE\_IGNORE\_LEAD\_SPACE | Ignores spaces before the first non-whitespace character within a line. |
| COMPARE\_IGNORE\_TRAIL\_SPACE | Ignores spaces after the last non-whitespace characters within a line. |
| COMPARE\_OPEN\_REPORT | Opens the report file. COMPARE\_GENERATE\_REPORT must also be specified. |
| COMPARE\_REPORT\_3\_COL | Outputs report in a 3 column format. |
| COMPARE\_REPORT\_DIFF\_ONLY | Reports non-identical lines only. |
| COMPARE\_QUALITY\_1 | Fastest method that searches nearby lines. |
| COMPARE\_QUALITY\_2 | Faster method. |
| COMPARE\_QUALITY\_3 | Medium speed. |
| COMPARE\_QUALITY\_4 | More precise method. |
| COMPARE\_QUALITY\_5 | Most precise method that searches the entire file (up to a certain limit). |
| COMPARE\_QUICK | Quickly compares, and will not highlight differences. This flag cannot be combined with other options except COMPARE\_QUIET. If the numbers of lines are different, the return value is E\_DIFF. Supported on Version 22.2.1 or later. |
| COMPARE\_QUIET | Does not display any output messages. |
| COMPARE\_RESET | Resets comparison or synchronized scrolling mode and clears comparison results. |
| COMPARE\_RESET\_AFTER | Resets comparison or synchronized scrolling mode and clears comparison results after comparison and report generation. COMPARE\_GENERATE\_REPORT must also be specified. |
| COMPARE\_RESTORE\_POS | Restores window positions when finished. |
| COMPARE\_SAVE\_OPTIONS | Saves the specified options as the default options of the comparison. |
| COMPARE\_SPLIT\_VERT | Splits the window vertically to display documents. Supported on Version 21.7 or later. |
| COMPARE\_SPLIT\_VIEW\_ONLY | Shows the two documents in a split window without highlighting differences. Supported on Version 21.8 or later. |
| COMPARE\_SWAP\_FILES | Swaps the left and right positions of the two documents. |
| COMPARE\_SWITCH\_NO\_WRAP | Switches to no wrap. |
| COMPARE\_SYNC\_CARET | Synchronizes cursor positions. |
| COMPARE\_SYNC\_SCROLL\_HORZ | Synchronizes horizontal scrolling. |
| COMPARE\_SYNC\_SCROLL\_ONLY | Show compared documents without highlighting differences. |
| COMPARE\_SYNC\_SCROLL\_VERT | Synchronizes vertical scrolling. |
| COMPARE\_TILE\_HORZ | Tiles documents horizontally. |
| COMPARE\_TILE\_VERT | Tiles documents vertically. |

`pszDocument1`

Specifies the string to identify the first document. This value can be a file name, file name with the full path, or a colon (:) followed by the one-based index of the document in the current group. For
example, "filename.csv", "C:\\data\\filename.csv", or ":2". The document must be open. If both `pszDocument1` and `pszDocument2` are empty strings, the active document and the last active document before it are compared. NULL is not allowed.

`pszDocument2`

Specifies the string to identify the second document. The format of this value is the same as pszDocument1.

`pszResultFileName`

If COMPARE\_GENERATE\_REPORT is specified in the nFlags parameter, EmEditor saves a comparison report as the specified file name.

## Return Values

The return value can be one of the following values. The return value is a negative value if an error occurs.

| Value | Meaning |
| --- | --- |
| E\_DOCUMENT\_1\_NOT\_FOUND | Cannot find the first document. |
| E\_DOCUMENT\_2\_NOT\_FOUND | Cannot find the second document. |
| E\_FAIL | Unspecified error. |
| E\_NOT\_MDI | Tabs must be enabled. |
| E\_ABORT | Aborted by a user. |
| E\_INVALIDARG | The combination of flags is not valid. |
| S\_OK | The comparison was reset (COMPARE\_RESET), or the documents are shown without a comparison (COMPARE\_SYNC\_SCROLL\_ONLY or COMPARE\_SPLIT\_VIEW\_ONLY). |
| S\_DIFF | Two documents are NOT identical. |
| E\_DIFF | Two documents are NOT identical. This negative value is returned instead of S\_DIFF if COMPARE\_QUICK is specified and the numbers of lines are different. |
| S\_MATCHED | Two documents are identical. |
| S\_MATCHED\_IGNORED | Two documents are identical except for ignored places. |

## Examples

The following example compares the first two documents of the window. Tabs must be enabled.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const UINT nFlags = COMPARE_TILE_VERT | COMPARE_SYNC_SCROLL_VERT | COMPARE_QUALITY_DEF;
	if( FAILED( Editor_Compare( hwndView, nFlags, L":1", L":2", NULL ) ) ){
		Editor_SetStatusW( hwndView, L"The documents cannot be compared." );
	}
}
```

The code replaces the functions with the same names in `MyPlugin.cpp` of [Your First Plug-in (Tutorial)](../tutorial/first_plugin).

## Version

Supported on EmEditor Professional Version 17.7 or later.
