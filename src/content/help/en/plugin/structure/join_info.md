# JOIN\_INFO

Used by [EE\_JOIN](../message/ee_join) message.

```cpp
typedef struct _JOIN_INFO {
	UINT cbSize;
	UINT flags;
	LPCWSTR pszDocument1;
	LPCWSTR pszDocument2;
	LPCWSTR pszColumn1;
	LPCWSTR pszColumn2;
	LPCWSTR pszSelect;
	UINT iDocument3;
	int nLimit;
	LPCWSTR pszSeparator;
} JOIN_INFO;
```

## Fields

`cbSize`

Specifies the size of this structure, sizeof( JOIN\_INFO ). JOIN\_INFO\_V1\_SIZE is also accepted, in which case the `nLimit` and `pszSeparator` fields are not used.

`flags`

Specifies a combination of the following values.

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

`pszDocument2`

Specifies the string to identify the second document. The format of this value is the same as pszDocument1.

`pszColumn1`

Specifies the string to identify the key column of the first document. This value can be either the first line of the column or a colon (:) followed by the one-based index of the column. For
example, "first\_name" or ":5".

`pszColumn2`

Specifies the string to identify the key column of the second document. The format of this value is the same as pszColumn1.

`pszSelect`

Specifies the string to select which columns to include in the output document. For example, "file1.csv>column1,file2.csv>column2". Use '+' instead of ',' to concatenate with the previous column, and '\|' to use the first non-empty value. A column can also be specified as a colon (:) and its one-based index, or as a range, for example, ":1>:2" or "file1.csv>1-3". If this is an empty string, all columns of both documents are included. NULL is not allowed.

`iDocument3`

This field will be filled with the zero-based index of the output document when the function returns.

`nLimit`

Specifies the maximum number of splits per cell. If 0 is specified, the number of splits is not limited. This field is ignored unless JOIN\_FLAG\_MATCH\_SPLIT\_BOTH or JOIN\_FLAG\_MATCH\_SPLIT\_ONE is specified.

`pszSeparator`

Specifies a string as a separator when splitting a cell. This field is ignored unless JOIN\_FLAG\_MATCH\_SPLIT\_BOTH or JOIN\_FLAG\_MATCH\_SPLIT\_ONE is specified.

## Version

Supported on EmEditor Professional Version 14.8 or later.
