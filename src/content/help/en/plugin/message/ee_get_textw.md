# EE\_GET\_TEXTW

Retrieves the document text. If the document contains more than `0x7fffffff` UTF-16 code units, the text is truncated to that length. In Fast View mode, such a document is not retrieved, and the return value is 0. You can send this message explicitly or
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

If `nBufferSize` is 0, returns the required buffer size, in `WCHAR` elements, including the terminating null character. If the document contains more than `0x7fffffff` UTF-16 code units, the return value is `0x80000000` (0 in Fast View mode).

If `nBufferSize` is not 0, returns the number of `WCHAR` elements copied to the buffer. This number includes the terminating null character, but not in Fast View. The copied text always ends with a null character, so use `wcslen()` to get its length. If the buffer is too small, the text is truncated. In Version 26.5.3 and earlier, the return value is 0 and the text is not complete in this case, except in Fast View mode.

Returns zero if an error occurs, or if the document is being opened or saved or a CSV validation is running.

## Version

Supported on EmEditor Professional Version 26.2.7 or later.
