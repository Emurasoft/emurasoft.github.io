# STRING\_BUF

Used by [EE\_INFO message](../message/ee_info).

```cpp
typedef struct _STRING_BUF {
	LPWSTR pBuf;
	UINT cchBuf;
} STRING_BUF;
```

## Members

`pBuf`

Specifies a buffer to retrieve a string.

`cchBuf`

Specifies the size of the buffer in characters.

## Examples

Set `pBuf` and `cchBuf` before you send the message. The buffer must be large enough for the whole path. With EI\_GET\_FILE\_NAME\_EX, EmEditor does not return the necessary size, so use a buffer of 32768 characters. With EI\_GET\_TITLE, send the message with lParam set to 0 first to retrieve the necessary size. The following example shows the path of the document on the status bar.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	std::vector<WCHAR> buf( 32768 );   // a path longer than MAX_PATH works, too
	STRING_BUF sb = { buf.data(), (UINT)buf.size() };
	Editor_Info( hwndView, EI_GET_FILE_NAME_EX, (LPARAM)&sb );
	Editor_SetStatusW( hwndView, buf.data() );
}
```

The code replaces the functions with the same names in `MyPlugin.cpp` of [Your First Plug-in (Tutorial)](../tutorial/first_plugin).

## Version

Supported on Version 20.6 or later.
