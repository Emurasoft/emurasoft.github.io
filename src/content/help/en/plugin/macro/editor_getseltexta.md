# Editor\_GetSelTextA

Retrieves the selected ANSI text. You can use this inline function or explicitly send the [EE\_GET\_SEL\_TEXTA](../message/ee_get_sel_texta) message.

```cpp
UINT_PTR Editor_GetSelTextA( HWND hwnd, UINT_PTR nBufferSize, LPSTR szBuffer );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`nBufferSize`

Specifies the maximum number of characters in bytes to copy to the buffer,
including the NULL character.

`szBuffer`

Pointer to the buffer that will receive the text.

## Return Values

If `nBufferSize` is zero, the return value is the required size, in
bytes, for a buffer that can receive the text. If `nBufferSize` is not
zero, the return value is not used.
