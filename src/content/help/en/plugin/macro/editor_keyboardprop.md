# Editor\_KeyboardProp

Displays the Keyboard Properties for the specified command ID and configuration. You can use this inline function or explicitly send the [EE\_KEYBOARD\_PROP](../message/ee_keyboard_prop) message.

```cpp
BOOL Editor_KeyboardProp( HWND hwnd, UINT nCmdID, LPCWSTR pszConfigName );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`nCmdID`

Specifies the command ID for the initial selection on the Keyboard Properties.

`pszConfigName`

Specifies the configuration for which EmEditor displays the Keyboard Properties. If this is NULL, the keyboard settings of all configurations are displayed.

## Return Values

If the user selects OK on the Keyboard Properties, the return value is TRUE. If the user selects Cancel, the return value is FALSE.

## Examples

The following example displays the keyboard settings of the configuration with the **Save** command selected.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR szConfig[MAX_CONFIG_NAME] = { 0 };
	Editor_GetConfigW( hwndView, szConfig );
	Editor_KeyboardProp( hwndView, EEID_FILE_SAVE, szConfig );
}
```

The code replaces the functions with the same names in `MyPlugin.cpp` of [Your First Plug-in (Tutorial)](../tutorial/first_plugin).

## Version

Supported on EmEditor Professional Version 7.00 or later.
