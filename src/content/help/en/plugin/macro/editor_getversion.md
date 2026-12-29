# Editor\_GetVersion

Returns the version number. You can use this inline function or explicitly send
the [EE\_GET\_VERSION](../message/ee_get_version)
message.

```cpp
UINT Editor_GetVersion( HWND hwnd );
UINT Editor_GetVersionEx( HWND hwnd, UINT* pnProductType );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`pnProductType`

Specifies a pointer to an unsigned integer value. This message returns one of the
following value.

| Value | Meaning |
| --- | --- |
| VERSION\_PRO | EmEditor Professional |
| VERSION\_FREE | EmEditor Free |

## Return Values

Returns the version number as major × 10000 + minor × 1000 + revision. For instance, if the version number is 25.1.907, the return value will be 251907.

## Examples

The following example displays the version of EmEditor, and checks whether it is 26.5 or later.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const UINT nVersion = Editor_GetVersion( hwndView );   // 265003 for Version 26.5.3
	WCHAR sz[80];
	swprintf_s( sz, L"%u: %s", nVersion, nVersion >= 265000 ? L"supported" : L"not supported" );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

The code replaces the functions with the same names in `MyPlugin.cpp` of [Your First Plug-in (Tutorial)](../tutorial/first_plugin).
