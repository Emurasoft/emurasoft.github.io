# Editor\_SetConfigW

Changes to a configuration specified by a Unicode string. You can use this inline function or explicitly send the [EE\_SET\_CONFIGW](../message/ee_set_configw) message.

```cpp
BOOL Editor_SetConfigW( HWND hwnd, LPWSTR szConfigName );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`szConfigName`

Specifies a configuration by a Unicode string.

## Return Values

If the specified configuration exists and is selected, the return value is TRUE. Otherwise, the return value is FALSE.

## Examples

The following example changes the configuration of the document to HTML.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR szConfig[MAX_CONFIG_NAME] = L"HTML";
	if( !Editor_SetConfigW( hwndView, szConfig ) ){
		MessageBoxW( hwndView, L"The configuration is not found.", L"My Plug-in", MB_OK );
	}
}
```

The code replaces the functions with the same names in `MyPlugin.cpp` of [Your First Plug-in (Tutorial)](../tutorial/first_plugin).

## Version

Supported on EmEditor Professional Version 3.00 or later.
