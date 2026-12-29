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

Specifies the URL of the Help page to display.

## Return Values

Return value is not used.

## Examples

The following example opens a web page with the settings that EmEditor uses for its Help.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_Help( hwndView, L"https://www.emeditor.com/" );
}
```

The code replaces the functions with the same names in `MyPlugin.cpp` of [Your First Plug-in (Tutorial)](../tutorial/first_plugin).

## Version

Supported on EmEditor Version 7.00 or later.
