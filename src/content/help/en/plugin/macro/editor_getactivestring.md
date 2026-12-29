# Editor\_GetActiveString

Retrieves the active string (such as a URL or a mail address) at the mouse pointer. If there is no active string, or in Fast View mode, the string is empty. You can use this inline function or explicitly send the
[EE\_GET\_ACTIVE\_STRING](../message/ee_get_active_string) message.

```cpp
int Editor_GetActiveString( HWND hwnd, ACTIVE_STRING_INFO* pInfo );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`pInfo`

Pointer to the [ACTIVE\_STRING\_INFO](../structure/active_string_info) structure.

## Return Values

Returns the size of the buffer in characters needed to retrieve the active string including the terminating NULL character.

## Examples

The following example displays the link at the mouse pointer. Run it with a keyboard shortcut while the mouse pointer is on a link.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR sz[1024] = { 0 };
	ACTIVE_STRING_INFO asi = { 0 };
	asi.cbSize = sizeof( asi );
	asi.pBuf = sz;
	asi.cchBuf = _countof( sz );
	Editor_GetActiveString( hwndView, &asi );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

The code replaces the functions with the same names in `MyPlugin.cpp` of [Your First Plug-in (Tutorial)](../tutorial/first_plugin).

## Version

Supported on Version 16.9 or later.
