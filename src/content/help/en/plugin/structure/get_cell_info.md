# GET\_CELL\_INFO

Used by [Editor\_GetCell](../macro/editor_getcell) and [Editor\_SetCell](../macro/editor_setcell)
inline functions ( [EE\_GET\_CELL](../message/ee_get_cell) and [EE\_SET\_CELL](../message/ee_set_cell) messages).

```cpp
typedef struct _GET_CELL_INFO {
	UINT_PTR cch;
	UINT flags;
	UINT_PTR yLine;
	int iColumn;
} GET_CELL_INFO;
```

## Fields

`cch`

When used with the [Editor\_GetCell](../macro/editor_getcell) inline function ( [EE\_GET\_CELL](../message/ee_get_cell) message), this field specifies the size of the buffer (`szString`), in characters, including the terminating NULL character. If zero is specified, the text is not copied. The return value is the required size, in characters, for a buffer that can receive the text, whether this field is zero or not. If the `iColumn` field is -1, this field is ignored. This field is not used with the [Editor\_SetCell](../macro/editor_setcell) inline function ( [EE\_SET\_CELL](../message/ee_set_cell) message).

`flags`

If used with the Editor\_GetCell inline function or EE\_GET\_CELL message, specify one of the following values.

| Value | Meaning |
| --- | --- |
| CELL\_INCLUDE\_NONE | The returned text may not include surrounded double-quotes or delimiters. |
| CELL\_INCLUDE\_QUOTES | The returned text may include surrounded double-quotes but no delimiters. |
| CELL\_INCLUDE\_QUOTES\_AND\_DELIMITER | The returned text may include surrounded double-quotes and delimiters. |

If used with the Editor\_SetCell inline function or EE\_SET\_CELL message, specify one of the following values.

| Value | Meaning |
| --- | --- |
| CELL\_AUTO\_QUOTE | Checks whether the string contains delimiters, newlines, or quotes, and escapes those characters and adds quotes if necessary. |
| CELL\_DONT\_QUOTE | Doesn't do the above process. |
| CELL\_ALWAYS\_QUOTE | Always adds quotes. |

`yLine`

Specifies the zero-based logical line number of the cell to retrieve or set.

`iColumn`

Specifies the zero-based index of the column to retrieve or set. If -1 is specified with the Editor\_GetCell inline function (EE\_GET\_CELL message), the return value is the number of columns, or 0 if the document is not in CSV mode.

## Version

Supported on EmEditor Professional Version 14.7 or later.
