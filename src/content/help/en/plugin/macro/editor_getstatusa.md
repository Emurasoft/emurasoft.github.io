# Editor\_GetStatusA

Retrieves the last message that was displayed on the status bar, as an ANSI string. The size of the file and the number of lines that EmEditor displays after it opens a file are not retrieved. You can use this inline function
or explicitly send the [EE\_GET\_STATUSA message](../message/ee_get_statusa).

```cpp
UINT_PTR Editor_GetStatusA( HWND hwnd, LPCSTR szStatus, UINT_PTR nBufSize );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`nBufSize`

Specifies the size of buffer in bytes to retrieve the string, including
the terminating null character. You must specify 0 if `szStatus` is
NULL. If the buffer size is not enough, the return value is 0, and the contents of the buffer are not valid.

`szStatus`

Specifies the buffer to retrieve the string. If NULL is specified, returns
the size of the buffer enough to retrieve the string.

## Return Values

If `szStatus` is NULL, returns the size of the buffer in bytes enough to retrieve the string including the terminating null character. Otherwise, returns the number of bytes copied including the terminating null character, or 0 if the buffer size is not enough.
