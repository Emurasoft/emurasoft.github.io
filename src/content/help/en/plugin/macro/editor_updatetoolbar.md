# Editor\_UpdateToolbar

Updates a button status in a toolbar. You can use this inline function or explicitly send the [EE\_UPDATE\_TOOLBAR](../message/ee_update_toolbar) message.

```cpp
void Editor_UpdateToolbar( HWND hwnd, UINT nCmdID );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`nCmdID`

Specifies the command ID of the button. EmEditor updates the status of all toolbar buttons regardless of this value.

## Return Values

Return value is not used.

## Examples

The following example makes the plug-in an on/off command. After the state is changed, EmEditor calls `QueryStatus` again to update the button.

```cpp
static bool s_bOn = false;

void CMyFrame::OnCommand( HWND hwndView )
{
	s_bOn = !s_bOn;
	Editor_UpdateToolbar( hwndView, EEGetCmdID() );
}

BOOL CMyFrame::QueryStatus( HWND hwndView, LPBOOL pbChecked )
{
	*pbChecked = s_bOn;
	return TRUE;
}
```

The code replaces the functions with the same names in `MyPlugin.cpp` of [Your First Plug-in (Tutorial)](../tutorial/first_plugin).
