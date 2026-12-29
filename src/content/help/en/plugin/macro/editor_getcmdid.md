# Editor\_GetCmdID

Obtains the Plug-in command ID. You can use this inline function or explicitly send the [EE\_GET\_CMD\_ID](../message/ee_get_cmd_id)
message.

```cpp
UINT Editor_GetCmdID( HWND hwnd, HINSTANCE hInstance );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`hInstance`

Specifies the Plug-in instance handle.

## Return Values

Returns command ID to run this Plug-in.

## Examples

The following example displays the position of the plug-in on the **Plug-ins** menu.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const UINT nID = Editor_GetCmdID( hwndView, EEGetInstanceHandle() );
	WCHAR sz[80];
	swprintf_s( sz, L"The command ID is %u. This is plug-in %u.", nID, nID - EEID_PLUG_IN1 + 1 );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

The code replaces the functions with the same names in `MyPlugin.cpp` of [Your First Plug-in (Tutorial)](../tutorial/first_plugin).
