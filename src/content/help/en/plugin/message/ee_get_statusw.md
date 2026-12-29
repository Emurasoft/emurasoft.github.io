# EE\_GET\_STATUSW

Retrieves the last message that was displayed on the status bar, as a Unicode string. The size of the file and the number of lines that EmEditor displays after it opens a file are not retrieved. You can send this
message explicitly or use the [Editor\_GetStatusW](../macro/editor_getstatusw) inline function.

```cpp
EE_GET_STATUSW
wParam = nBufSize;
lParam = (LPARAM) (LPWSTR) szStatus;
```

## Parameters

`nBufSize`

Specifies the size of buffer in characters to retrieve the string including
the terminating null character. You can specify 0 if `szStatus` is
NULL. If the buffer size is not enough, `szStatus` will retrieve no
string.

`szStatus`

Specifies the buffer to retrieve the string. If NULL is specified, returns
the size of the buffer enough to retrieve the string.

## Return Values

Returns the size of the buffer in characters enough to retrieve the string
including the terminating null character. If the status bar is hidden, the return value is 0.
