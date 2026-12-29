# Editor\_GetLineA

Retrieves the ANSI text on the specified line. You can use this inline function or explicitly send the [EE\_GET\_LINEA](../message/ee_get_linea) message.

```cpp
UINT_PTR Editor_GetLineA( HWND hwnd, GET_LINE_INFO* pGetLineInfo, LPSTR szString );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`pGetLineInfo`

Pointer to the [GET\_LINE\_INFO](../structure/get_line_info) structure.

`szString`

Pointer to the buffer that will receive the text. The text is converted using the ANSI code page for the encoding of the document, or the system ANSI code page if the encoding is Unicode (including UTF-8). Characters that are not in the code page are lost. To retrieve all characters, use the Unicode version.

## Return Values

If _pGetLineInfo->cch_ is zero, the return value is the
required size, in bytes, for a buffer that can receive the text. If _pGetLineInfo->cch_ is not zero, the return value is not used.

The buffer must be large enough for the whole line. Otherwise, the text is not terminated by a NULL character.
