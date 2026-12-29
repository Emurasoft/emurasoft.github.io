# Editor\_GetStatusW

Retrieves the last message that was displayed on the status bar, as a Unicode string. The size of the file and the number of lines that EmEditor displays after it opens a file are not retrieved. You can use this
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
including the terminating null character. If the status bar is hidden, the return value is 0.

## Examples

The following example displays the text of the status bar.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR sz[260] = { 0 };
	Editor_GetStatusW( hwndView, sz, _countof( sz ) );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

The code replaces the functions with the same names in `MyPlugin.cpp` of [Your First Plug-in (Tutorial)](../tutorial/first_plugin).
