# Editor\_GetStatusW

Retrieves the Unicode text displayed on the status bar. You can use this
inline function or explicitly send the [EE\_GET\_STATUSW message](../message/ee_get_statusw).

```cpp
UINT_PTR Editor_GetStatusW( HWND hwnd, LPCWSTR szStatus, UINT_PTR nBufSize );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`nBufSize`

Specifies the size of buffer in characters to retrieve the string, including
the terminating null character. You can specify 0 if `szStatus` is
NULL. If the buffer size is not enough, `szStatus` will retrieve no
string.

`szStatus`

Specifies the buffer to retrieve the string. If NULL is specified, returns
the size of the buffer enough to retrieve the string.

## Return Values

Returns the size of the buffer in characters enough to retrieve the string
including the terminating null character.
