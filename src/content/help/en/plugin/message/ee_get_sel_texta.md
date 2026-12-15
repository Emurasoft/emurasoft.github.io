# EE\_GET\_SEL\_TEXTA

Retrieves the selected ANSI text. You can send this message explicitly or by
using the [Editor\_GetSelTextA](../macro/editor_getseltexta) inline function.

```cpp
EE_GET_SEL_TEXTA
wParam = (WPARAM) (UINT_PTR) nBufferSize;
lParam = (LPARAM) (LPSTR) szBuffer;
```

## Parameters

`nBufferSize`

Specifies the maximum number of characters in bytes to copy to the buffer,
including the NULL character.

`szBuffer`

Pointer to the buffer that will receive the text.

## Return Values

If `nBufferSize` is zero, the return value is the required size, in
bytes, for a buffer that can receive the text. If `nBufferSize` is not
zero, the return value is not used.
