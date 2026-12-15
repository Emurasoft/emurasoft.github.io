# Editor\_GetSelTextW

Retrieves the selected Unicode text. You can use this inline function or explicitly send the [EE\_GET\_SEL\_TEXTW](../message/ee_get_sel_textw) message.

```cpp
UINT_PTR Editor_GetSelTextW( HWND hwnd, UINT_PTR nBufferSize, LPWSTR szBuffer );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`nBufferSize`

Specifies the maximum number of characters in words to copy to the buffer,
including the NULL character.

`szBuffer`

Pointer to the buffer that will receive the text.

## Return Values

If `nBufferSize` is zero, the return value is the required size, in words,
for a buffer that can receive the text. If `nBufferSize` is not zero, the
return value is not used.
