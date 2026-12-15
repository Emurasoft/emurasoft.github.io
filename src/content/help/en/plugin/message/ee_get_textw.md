# EE\_GET\_TEXTW

Retrieves the document text. If the document contains more than `0x7fffffff` UTF-16 code units, the text is truncated to that length. You can send this message explicitly or
by using the [Editor\_GetTextW](../macro/editor_gettextw) inline function.

```cpp
EE_GET_TEXTW
wParam = (WPARAM) (UINT_PTR) nBufferSize;
lParam = (LPARAM) (LPWSTR) szBuffer;
```

## Parameters

`nBufferSize`

The capacity of the buffer, in `WCHAR` elements, including space for the terminating null character.

`szBuffer`

A pointer to the buffer that receives the document text.

## Return Values

If `nBufferSize` is 0, returns the required buffer size, in `WCHAR` elements, including the terminating null character. If the document contains more than `0x7fffffff` UTF-16 code units, the return value is `0x80000000`.

If `nBufferSize` is not 0, returns the number of `WCHAR` elements copied to the buffer, not including the terminating null character.

Returns zero if an error occurs, or if the document is being opened or saved or a CSV validation is running.
