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

Pointer to the buffer that will receive the text.

## Return Values

If _pGetLineInfo->cch_  is zero, the return value is the
required size, in bytes, for a buffer that can receive the text. If _pGetLineInfo->cch_. is not zero, the return value is not used.
