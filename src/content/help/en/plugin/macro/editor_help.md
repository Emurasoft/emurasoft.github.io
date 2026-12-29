# Editor\_Help

Displays the specified page of the Help. You can use this inline function or explicitly send
the [EE\_HELP](../message/ee_help)
message.

```cpp
void Editor_Help( HWND hwnd, LPCWSTR szPageURL );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`szPageURL`

Specifies the path of the Help page, relative to the top of the Help, for example `plugin/index.html`. A full URL cannot be used. If this parameter is NULL, the first page of the Help is displayed.

## Return Values

Return value is not used.

## Examples

The following example opens the Plug-in Reference in the Help of EmEditor.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_Help( hwndView, L"plugin/index.html" );
}
```

The code replaces the functions with the same names in `MyPlugin.cpp` of [Your First Plug-in (Tutorial)](../tutorial/first_plugin).

## Version

Supported on EmEditor Version 7.00 or later.
