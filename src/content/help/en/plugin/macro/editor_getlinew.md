# Editor\_GetLineW

Retrieves the Unicode text on the specified line. You can use this inline function or explicitly send the
[EE\_GET\_LINEW](../message/ee_get_linew) message.

```cpp
UINT_PTR Editor_GetLineW( HWND hwnd, GET_LINE_INFO* pGetLineInfo, LPWSTR szString );
UINT_PTR Editor_GetLineW( HWND hwnd, HEEDOC hDoc, UINT_PTR yLine, LPWSTR pBuf, UINT_PTR cchBuf, UINT flags, BYTE byteCrLf );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`pGetLineInfo`

Pointer to the [GET\_LINE\_INFO](../structure/get_line_info) structure.

`szString`

Pointer to the buffer that will receive the text.

`hDoc`

Specifies the handle to the target document.

`yLine`

Specifies a line number of the text to retrieve.

`pBuf`

Pointer to the buffer that will receive the text.

`cchBuf`

Specifies the maximum number of characters to copy to the buffer specified by the `pBuf` parameter. If zero is specified,
the return value is the
required size, in characters, for the buffer that can receive the text.

`flags`

The low word of this parameter is a combination of the following values.

| Value | Meaning |
| --- | --- |
| FLAG\_LOGICAL | Specifies `yLine` field by logical coordinates `yLine`. |
| FLAG\_WITH\_CRLF | Adds return codes to the text. |

The high word of this parameter is ignored. The target document is specified by the `hDoc` parameter.

`byteCrLf`

This parameter is not used. Because it is passed by value, this overload cannot retrieve the newline characters of the line. To retrieve them, use the overload with the [GET\_LINE\_INFO](../structure/get_line_info) structure, and specify FLAG\_LOGICAL and FLAG\_GET\_CRLF\_BYTE in its `flags` member.

## Return Values

If `cchBuf` is zero, the return value is the required
size, in characters, for a buffer that can receive the text. If `cchBuf` is not zero, the
return value is not used.
