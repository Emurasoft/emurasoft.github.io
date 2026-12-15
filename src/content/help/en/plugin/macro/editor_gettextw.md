# Editor\_GetTextW

Retrieves the document text. If the document contains more than `0x7fffffff` UTF-16 code units, the text is truncated to that length. You can use this inline function or explicitly send the [EE\_GET\_TEXTW](../message/ee_get_textw) message.

```cpp
UINT_PTR Editor_GetTextW( HWND hwnd, UINT_PTR nBufferSize, LPWSTR szBuffer );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`nBufferSize`

The capacity of the buffer, in `WCHAR` elements, including space for the terminating null character.

`szBuffer`

A pointer to the buffer that receives the document text.

## Return Values

If `nBufferSize` is 0, returns the required buffer size, in `WCHAR` elements, including the terminating null character. If the document contains more than `0x7fffffff` UTF-16 code units, the return value is `0x80000000`.

If `nBufferSize` is not 0, returns the number of `WCHAR` elements copied to the buffer, not including the terminating null character.

Returns zero if an error occurs, or if the document is being opened or saved or a CSV validation is running.
