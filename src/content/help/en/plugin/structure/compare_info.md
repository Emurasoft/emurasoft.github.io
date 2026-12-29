# COMPARE\_INFO

Used by [EE\_COMPARE](../message/ee_compare) message.

```cpp
typedef struct _COMPARE_INFO {
	UINT cbSize;
	UINT flags;
	LPCWSTR pszDocument1;
	LPCWSTR pszDocument2;
	LPCWSTR pszResultFileName;
} COMPARE_INFO;
```

## Fields

`cbSize`

Specifies the size of this structure, sizeof( COMPARE\_INFO ).

`flags`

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

If COMPARE\_GENERATE\_REPORT is specified in the flags field, EmEditor saves a comparison report as the specified file name.

## Version

Supported on EmEditor Professional Version 17.7 or later.
