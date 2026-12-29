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

Pointer to the buffer that will receive the text. The text is converted using the ANSI code page for the encoding of the document, or the system ANSI code page if the encoding is Unicode (including UTF-8). Characters that are not in the code page are lost. To retrieve all characters, use the Unicode version.

## Return Values

If `nBufferSize` is zero, the return value is the required size, in
bytes, for a buffer that can receive the text. If `nBufferSize` is not
zero, the return value is not used.

If nothing is selected, the required size is 0. The buffer must be large enough for the whole text. Otherwise, it can receive an empty string.
