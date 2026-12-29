# Editor\_Join

Combines two CSV documents specifying key columns, using a method similar to JOIN operations, and creates a new document. You can use this inline function or explicitly send
the [EE\_JOIN](../message/ee_join) message.

```cpp
int Editor_Join( HWND hwnd, UINT nFlags, LPCWSTR pszDocument1, LPCWSTR pszColumn1, LPCWSTR pszDocument2, LPCWSTR pszColumn2, LPCWSTR pszSelect, LPCWSTR pszSeparator, int nLimit, int* piDocument3 );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`nFlags`

You can specify a combination of the following values.

| Value | Meaning |
| --- | --- |
| JOIN\_FLAG\_UNIQUE\_KEY\_1 | The specified column in the first document contains a unique key. |
| JOIN\_FLAG\_UNIQUE\_KEY\_2 | The specified column in the second document contains a unique key. |
| JOIN\_FLAG\_INCLUDE\_ALL\_1 | All lines in the first document should be included in the output. The output document will contain empty cells if lines in the first document do not have matches. |
| JOIN\_FLAG\_INCLUDE\_ALL\_2 | All lines in the second document should be included in the output. The output document will contain empty cells if lines in the second document do not have matches. |
| JOIN\_FLAG\_MATCH\_CASE | Matches cases. |
| JOIN\_FLAG\_SIMPLE\_JOIN | Merge two documents without comparing keys. If this is specified, `pszColumn1` and `pszColumn2` parameters are ignored. |
| JOIN\_FLAG\_IGNORE\_HEADINGS\_1 | Ignore headings in the first document so that headings from the first document are retained in the merged document. |
| JOIN\_FLAG\_IGNORE\_HEADINGS\_2 | Ignore headings in the second document. |
| JOIN\_FLAG\_CONTAIN | Key1 contains Key2. Supported on Version 20.0 or later. |
| JOIN\_FLAG\_START\_WITH | Key1 starts with Key2. Supported on Version 20.0 or later. |
| JOIN\_FLAG\_END\_WITH | Key1 ends with Key2. Supported on Version 20.0 or later. |
| JOIN\_FLAG\_MATCH\_SPLIT\_BOTH | Both split strings match. Supported on Version 20.0 or later. |
| JOIN\_FLAG\_MATCH\_SPLIT\_ONE | Key1 matches split Key2. Supported on Version 20.0 or later. |
| JOIN\_FLAG\_FUZZY | Uses fuzzy matching. This flag cannot be combined with JOIN\_FLAG\_END\_WITH, JOIN\_FLAG\_MATCH\_SPLIT\_BOTH, or JOIN\_FLAG\_MATCH\_SPLIT\_ONE. This flag makes the process slower. Supported on Version 22.0 or later. |
| JOIN\_FLAG\_SWAP | Swaps Key1 and Key2 if JOIN\_FLAG\_CONTAIN, JOIN\_FLAG\_START\_WITH, JOIN\_FLAG\_END\_WITH, or JOIN\_FLAG\_MATCH\_SPLIT\_ONE is also specified. The flags that end with \_1 then apply to the second document, and the flags that end with \_2 apply to the first document. Supported on Version 20.0 or later. |

JOIN\_FLAG\_SIMPLE\_JOIN, JOIN\_FLAG\_CONTAIN, JOIN\_FLAG\_START\_WITH, JOIN\_FLAG\_END\_WITH, JOIN\_FLAG\_MATCH\_SPLIT\_BOTH, and JOIN\_FLAG\_MATCH\_SPLIT\_ONE cannot be combined with each other. If none of them is specified, the whole keys must match.

`pszDocument1`

Specifies the string to identify the first document. This value can be a file name, file name with the full path, or a colon (:) followed by the one-based index of the document in the current group. For
example, "filename.csv", "C:\\data\\filename.csv", or ":2". If this is an empty string, the active document is used.

`pszColumn1`

Specifies the string to identify the key column of the first document. This value can be either the first line of the column or a colon (:) followed by the one-based index of the column. For
example, "first\_name" or ":5".

`pszDocument2`

Specifies the string to identify the second document. The format of this value is the same as pszDocument1.

`pszColumn2`

Specifies the string to identify the key column of the second document. The format of this value is the same as pszColumn1.

`pszSelect`

Specifies the string to select which columns to include in the output document. For example, "file1.csv>column1,file2.csv>column2". Use '+' instead of ',' to concatenate with the previous column, and '\|' to use the first non-empty value. A column can also be specified as a colon (:) and its one-based index, or as a range, for example, ":1>:2" or "file1.csv>1-3". If this is an empty string, all columns of both documents are included. NULL is not allowed.

`pszSeparator`

Specifies a string as a separator when splitting a cell. This parameter is ignored unless JOIN\_FLAG\_MATCH\_SPLIT\_BOTH or JOIN\_FLAG\_MATCH\_SPLIT\_ONE is specified.

`nLimit`

Specifies the maximum number of splits per cell. If 0 is specified, the number of splits is not limited. This parameter is ignored unless JOIN\_FLAG\_MATCH\_SPLIT\_BOTH or JOIN\_FLAG\_MATCH\_SPLIT\_ONE is specified.

`piDocument3`

This field will be filled with the zero-based index of the output document when the function returns. If this is NULL, this field will be ignored.

## Return Values

The return value
is the number of the lines in the new document. The return value is a negative value if an error occurs. If an error occurs, the return value can be one of the following values:

| Value | Meaning |
| --- | --- |
| E\_DOCUMENT\_1\_NOT\_FOUND | Cannot find the first document. |
| E\_DOCUMENT\_2\_NOT\_FOUND | Cannot find the second document. |
| E\_COLUMN\_1\_NOT\_FOUND | Cannot find the first column. |
| E\_COLUMN\_2\_NOT\_FOUND | Cannot find the second column. |
| E\_SELECT\_SYNTAX | Syntax error in the Select string. |
| E\_SELECT\_DOCUMENT\_NOT\_FOUND | Cannot find a specified document in the Select string. |
| E\_SELECT\_COLUMN\_NOT\_FOUND | Cannot find a specified column in the Select string. |
| E\_DIFFERENT\_CSV\_MODE | Different CSV modes. |
| E\_NOT\_MDI | Tabs must be enabled. |
| E\_FILTER\_NOT\_SUPPORTED | A filter is active in one of the documents. |
| E\_INVALIDARG | The combination of flags is not valid. |
| E\_WRITE\_TEMP\_FILE | Temporary file write error. |
| E\_ABORT | Aborted by a user. |
| E\_FAIL | Unspecified error. |

## Examples

The following example joins the first two documents of the window by their first columns. Tabs must be enabled.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	int iDocument3 = 0;
	const int nLines = Editor_Join( hwndView, DEF_JOIN_FLAG | JOIN_FLAG_INCLUDE_ALL_1, L":1", L":1", L":2", L":1", L":1>:1,:1>:2,:2>:2", L"", 0, &iDocument3 );
	WCHAR sz[80];
	swprintf_s( sz, L"Result: %d", nLines );
	Editor_SetStatusW( hwndView, sz );
}
```

The code replaces the functions with the same names in `MyPlugin.cpp` of [Your First Plug-in (Tutorial)](../tutorial/first_plugin).

## Version

Supported on EmEditor Professional Version 14.8 or later.
