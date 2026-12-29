# EE\_GET\_LINEA

Retrieves the ANSI text on the specified line. You can send this message
explicitly or use the [Editor\_GetLineA](../macro/editor_getlinea) inline function.

```cpp
EE_GET_LINEA
wParam = (WPARAM) (GET_LINE_INFO*) pGetLineInfo;
lParam = (LPARAM) (LPSTR) szString;
```

## Parameters

`pGetLineInfo`

Specifies the pointer to
[GET\_LINE\_INFO](../structure/get_line_info)
structure.

`szString`

Pointer to the buffer that will receive the text. The text is converted using the ANSI code page for the encoding of the document, or the system ANSI code page if the encoding is Unicode (including UTF-8). Characters that are not in the code page are lost. To retrieve all characters, use the Unicode version.

## Return Values

If _pGetLineInfo->cch_ is zero, the return value is the
required size, in bytes, for a buffer that can receive the text. If _pGetLineInfo->cch_ is not zero, the return value is not used.

The buffer must be large enough for the whole line. Otherwise, the text is not terminated by a NULL character.
