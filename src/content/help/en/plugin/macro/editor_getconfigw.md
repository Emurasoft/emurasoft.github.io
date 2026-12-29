# Editor\_GetConfigW

Retrieves the selected configuration name as a Unicode string. You can use this inline function or explicitly send the [EE\_GET\_CONFIGW](../message/ee_get_configw) message.

To read the settings of a configuration, such as the tab columns, see [Settings of EmEditor (Tutorial)](../tutorial/editor_settings).

```cpp
void Editor_GetConfigW( HWND hwnd, LPWSTR szConfigName );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`szConfigName`

Specifies a buffer that will receive the configuration name. The buffer
size must be at least MAX\_CONFIG\_NAME in words.

## Return Values

The return value is not used.

## Examples

The following example displays the name of the configuration of the document.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR szConfig[MAX_CONFIG_NAME] = { 0 };
	Editor_GetConfigW( hwndView, szConfig );
	MessageBoxW( hwndView, szConfig, L"My Plug-in", MB_OK );
}
```

The code replaces the functions with the same names in `MyPlugin.cpp` of [Your First Plug-in (Tutorial)](../tutorial/first_plugin).
