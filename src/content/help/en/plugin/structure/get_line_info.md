# GET\_LINE\_INFO

Used by [Editor\_GetLineA](../macro/editor_getlinea)
and [Editor\_GetLineW](../macro/editor_getlinew)
inline functions ( [EE\_GET\_LINEA](../message/ee_get_linea) and
[EE\_GET\_LINEW](../message/ee_get_linew) messages).

```cpp
typedef struct _GET_LINE_INFO {
	UINT_PTR cch;
	UINT flags;
	UINT_PTR yLine;
	BYTE byteCrLf;
	HEEDOC hDoc;
} GET_LINE_INFO;
```

## Fields

`cch`

Specifies the size of the buffer that receives the text, including the terminating NULL character. The size is in bytes for the [Editor\_GetLineA](../macro/editor_getlinea) inline function ( [EE\_GET\_LINEA](../message/ee_get_linea) message), and in characters for the [Editor\_GetLineW](../macro/editor_getlinew) inline function ( [EE\_GET\_LINEW](../message/ee_get_linew) message). If zero is specified, the return value is the required size of the buffer, in the same unit.

`flags`

The low word of this parameter is a combination of the following values.

| Value | Meaning |
| --- | --- |
| FLAG\_LOGICAL | Specifies that the `yLine` field is in logical coordinates. |
| FLAG\_WITH\_CRLF | Adds the newline characters of the line to the text. In Version 26.5.3 and earlier, CR+LF is also added to the last line of the document if FLAG\_LOGICAL is not specified. |
| FLAG\_GET\_CRLF\_BYTE | Instructs the `byteCrLf` field to be filled with the flag indicating the newline characters. FLAG\_LOGICAL must also be specified. Supported on Version 10.00 or later. |

The high word of this parameter is the index of the tab of the target document. If the tab has two documents in a split window, the active one is targeted. A one-based index should be specified at the higher word of flags. If 0 is specified at the higher word of flags, the currently active document will
be targeted. If USE\_HDOC is specified at the higher word of flags, the `hDoc` field specifies the handle to the target document.

`yLine`

Specifies the zero-based line number of the text to retrieve. The line must exist. Compare it with the return value of [Editor\_GetLines](../macro/editor_getlines) first, because the return value for a missing line is not always 0.

`byteCrLf`

Receives the flag indicating the newline characters of the specified line. This field is used only when both FLAG\_LOGICAL and FLAG\_GET\_CRLF\_BYTE are specified in the `flags` field. It will become one of the following values.

| Value | Meaning |
| --- | --- |
| 0 | CR+LF or the end of file. |
| FLAG\_CR\_ONLY | CR only. |
| FLAG\_LF\_ONLY | LF only. |
| FLAG\_COL\_CONT | No newline character. The line is a very long line that continues to the next line. Supported on Version 20.5 or later. |

`hDoc`

Specifies the handle to the target document. This field is used only if USE\_HDOC is specified at the higher word of the `flags` field.
