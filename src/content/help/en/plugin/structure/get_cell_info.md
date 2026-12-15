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

If used with the Editor\_GetCell inline function or EE\_GET\_CELL message, this field specifies the maximum number of characters to copy to the buffer (szString
parameter of [Editor\_GetCell](../macro/editor_getcell) or lParam of [EE\_GET\_CELL](../message/ee_get_cell) message including the NULL character). If zero is specified,
the return value by Editor\_GetCell macro or EE\_GET\_CELL message is the
required size, in characters, for a buffer that can receive the text. However, if the iColumn field is -1, this value is ignored. This field is not used if used with the Editor\_SetCell inline function or EE\_SET\_CELL message.

`flags`

If used with the Editor\_GetCell inline function or EE\_GET\_CELL message, specifies on of the following values.

|     |     |
| --- | --- |
| CELL\_INCLUDE\_NONE | The returned text may not include surrounded double-quotes or delimiters. |
| CELL\_INCLUDE\_QUOTES | The returned text may include surrounded double-quotes but no delimiters. |
| CELL\_INCLUDE\_QUOTES\_AND\_DELIMITER | The returned text may include surrounded double-quotes and delimiters. |

If used with the Editor\_SetCell inline function or EE\_SET\_CELL message, specifies on of the following values.

|     |     |
| --- | --- |
| CELL\_AUTO\_QUOTE | Checks whether the string contains delimiters, newlines, or quotes, and escape those characters and add quotes if necessary. |
| CELL\_DONT\_QUOTE | Doesn't do the above process. |
| CELL\_ALWAYS\_QUOTE | Always adds quotes. |

`yLine`

Specifies a line number of the text to retrieve or set.

`iColumn`

Specifies the index of the column of the text you want to retrieve or set.
