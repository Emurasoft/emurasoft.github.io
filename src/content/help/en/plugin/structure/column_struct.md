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

Specifies the zero-based index of the column.

`yLineTop`

Specifies the zero-based logical line number of the first line to set or retrieve.

`yLines`

Specifies the number of lines to set or retrieve. If this is zero, all lines from `yLineTop` are used. `yLineTop` + `yLines` must not be larger than the number of lines in the document.

`pBuf`

When used with the Editor\_SetColumn inline function (EE\_SET\_COLUMN message), specifies a string to set or insert. The string can be separated by the delimiter specified in `pszDelimiter`. NULL is not allowed. Specify an empty string to clear the cells or to insert an empty column. When used with the Editor\_GetColumn inline function (EE\_GET\_COLUMN message), this field must be NULL. The text is returned in `hGlobalData`.

`cchBuf`

This field is not used with the Editor\_SetColumn inline function (EE\_SET\_COLUMN message). It must be 0 when used with the Editor\_GetColumn inline function (EE\_GET\_COLUMN message).

`pszDelimiter`

When used with the Editor\_SetColumn inline function (EE\_SET\_COLUMN message), specifies the delimiter to separate the string specified in `pBuf`. If this is empty, the same string is used for every cell in the column. When used with the Editor\_GetColumn inline function (EE\_GET\_COLUMN message), specifies the delimiter to insert between the cells in the returned text.

`flags`

When used with the Editor\_SetColumn inline function (EE\_SET\_COLUMN message), specify one of the following values.

| Value | Meaning |
| --- | --- |
| CELL\_AUTO\_QUOTE | Checks whether the string contains delimiters, newlines, or quotes, and escapes those characters and adds quotes if necessary. |
| CELL\_DONT\_QUOTE | Doesn't do the above process. |
| CELL\_ALWAYS\_QUOTE | Always adds quotes. |

The following values can also be combined.

| Value | Meaning |
| --- | --- |
| SET\_COLUMN\_INSERT | Inserts a new column at `iColumn` instead of setting the existing column. If `iColumn` is not an existing column, the new column is added at the end. |
| SET\_COLUMN\_IGNORE\_INCONSISTENT | Ignores the extra strings when `pBuf` contains more strings separated by `pszDelimiter` than the number of lines. If this flag is not specified, the message fails with E\_INCONSISTENT\_NUM\_OF\_CELLS. Supported on Version 23.0 or later. |

When used with the Editor\_GetColumn inline function (EE\_GET\_COLUMN message), specify one of the following values.

| Value | Meaning |
| --- | --- |
| CELL\_INCLUDE\_NONE | The returned text may not include surrounded double-quotes or delimiters. |
| CELL\_INCLUDE\_QUOTES | The returned text may include surrounded double-quotes but no delimiters. |
| CELL\_INCLUDE\_QUOTES\_AND\_DELIMITER | The returned text may include surrounded double-quotes and delimiters. |

The following values can also be combined.

| Value | Meaning |
| --- | --- |
| CELL\_DONT\_CHECK\_DELIMITER | Does not check whether each cell contains `pszDelimiter`. If this flag is not specified, the message fails if any cell contains `pszDelimiter`. In Version 26.5.3 and earlier, the cells are never checked in Fast View mode. |
| USE\_HGLOBAL | Specifies that the text is returned in `hGlobalData`. The text is returned in `hGlobalData` even if this flag is not specified, but specifying it is recommended. |

`hGlobalData`

Specifies a variable that receives a handle to the newly allocated global memory object when used with the Editor\_GetColumn inline function (EE\_GET\_COLUMN message). The caller must free this memory object using the GlobalFree function.

## Version

Supported on EmEditor Professional Version 16.7 or later.
