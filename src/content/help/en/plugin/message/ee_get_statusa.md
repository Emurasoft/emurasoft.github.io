# EE\_GET\_STATUSA

Retrieves the ANSI text displayed on the status bar. You can send this
message explicitly or use the [Editor\_GetStatusA inline function](../macro/editor_getstatusa).

```cpp
EE_GET_STATUSA
wParam = nBufLen;
lParam = (LPARAM) (LPSTR) szMessage;
```

## Parameters

`nBufLen`

Specifies the size of buffer in bytes to retrieve the string including the terminating null character. You must specify 0 if `szMessage` is NULL. If the buffer size is not enough, the return value is 0, and the contents of the buffer are not valid.

`szMessage`

Specifies the buffer to retrieve the string. If NULL is specified, returns the size of the buffer enough to retrieve the string.

## Return Values

If `szMessage` is NULL, returns the size of the buffer in bytes enough to retrieve the string including the terminating null character. Otherwise, returns the number of bytes copied including the terminating null character, or 0 if the buffer size is not enough.
