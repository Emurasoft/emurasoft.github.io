# COLUMN\_STRUCT

Used by [Editor\_GetColumn](../macro/editor_getcolumn)
inline function ( [EE\_GET\_COLUMN](../message/ee_get_column) message) or [Editor\_SetColumn](../macro/editor_setcolumn)
inline function ( [EE\_SET\_COLUMN](../message/ee_set_column) message).

```cpp
typedef struct _COLUMN_STRUCT {
	UINT cbSize;
	int iColumn;
	UINT_PTR yLineTop;
	UINT_PTR yLines;
	LPWSTR pBuf;
	UINT_PTR cchBuf;
	LPCWSTR pszDelimiter;
	UINT flags;
	HGLOBAL hGlobalData;
} COLUMN_STRUCT;
```

## Fields

`cbSize`

Specifies the size of this structure in bytes, sizeof(COLUMN\_STRUCT).

`iColumn`

Specifies the index of the column.

`yLineTop`

Specifies a line number of the first line to set.

`yLines`

Specifies the number of lines to set as a limit. If this is zero, no limit is specified.

`pBuf`

Specifies a string to set or insert when used with the Editor\_SetColumn inline function (EE\_SET\_COLUMN message). The string can be separated by the delimiter specified in `pszDelimiter`. It also specifies a buffer to receive the string when used with the Editor\_GetColumn inline function (EE\_GET\_COLUMN message).

`cchBuf`

Specifies the size of the buffer in characters when used with Editor\_GetColumn inline function (EE\_GET\_COLUMN message).

`pszDelimiter`

Specifies the delimiter to separate the string specified in `pBuf`. If this is empty, the same string is used for every cell in the column.

`flags`

Specifies on of the following values.

|     |     |
| --- | --- |
| CELL\_AUTO\_QUOTE | Checks whether the string contains delimiters, newlines, or quotes, and escape those characters and add quotes if necessary. |
| CELL\_DONT\_QUOTE | Don't do the above process. |
| CELL\_ALWAYS\_QUOTE | Always add quotes. |
| USE\_HGLOBAL | Specifies that the hGlobalData should be filled with the newly allocated global memory when used with the Editor\_GetColumn inline function (EE\_GET\_COLUMN message). The pBuf and cchBuf fields must be 0 when this flag is used. |

When used with the Editor\_SetColumn inline function (EE\_SET\_COLUMN message), the following values can also be combined.

|     |     |
| --- | --- |
| SET\_COLUMN\_INSERT | Inserts a new column at `iColumn` instead of setting the existing column. If `iColumn` is not an existing column, the new column is added at the end. |
| SET\_COLUMN\_IGNORE\_INCONSISTENT | Ignores the extra strings when `pBuf` contains more strings separated by `pszDelimiter` than the number of lines. If this flag is not specified, the message fails with E\_INCONSISTENT\_NUM\_OF\_CELLS. |

`hGlobalData`

Specifies a variable that receives a handle to the newly allocated global memory object when used with the Editor\_GetColumn inline function (EE\_GET\_COLUMN message). The caller must free this memory object using the GlobalFree function.
