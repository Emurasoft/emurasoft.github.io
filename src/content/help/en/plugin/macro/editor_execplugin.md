# Editor\_ExecPlugin

Executes a specified plug-in. You can use this inline function or explicitly send
the [EE\_EXEC\_PLUGIN](../message/ee_exec_plugin) message.

```cpp
HRESULT Editor_ExecPlugin( HWND hwnd, LPCWSTR pszName, LONG nFlags, WPARAM wParam, LPARAM lParam, LONG_PTR* pnResult );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`pszName`

Specifies the plug-in file name.

`nFlags`

Specifies a combination of the following values. PLUGIN\_FLAG\_EXEC\_COMMAND, PLUGIN\_FLAG\_USER\_MSG, and PLUGIN\_FLAG\_QUERY\_STATUS must be mutually exclusively specified.

| Value | Meaning |
| --- | --- |
| PLUGIN\_FLAG\_EXEC\_COMMAND | Runs the plug-in as if a user selected the plug-in command. The wParam and lParam parameters are ignored when this is specified. |
| PLUGIN\_FLAG\_USER\_MSG | Sends a message to the plug-in using the wParam and lParam parameters. |
| PLUGIN\_FLAG\_QUERY\_STATUS | Retrieves the plug-in status. The wParam and lParam parameters are ignored when this is specified. |
| PLUGIN\_FLAG\_ABSOLUTE\_PATH | The pszName contains the full path to the file. If this flag is not specified, the plug-in must exist in the default plug-in folder, which is PlugIns subfolder of the EmEditor install folder. |

`wParam`

Specifies the first parameter to send to the plug-in. The meaning of the parameter depends on each plug-in.

`lParam`

Specifies the second parameter to send to the plug-in. The meaning of the parameter depends on each plug-in.

`pnResult`

Pointer to a variable that receives the result. This parameter can be NULL. If PLUGIN\_FLAG\_EXEC\_COMMAND is specified, the result is 0. If PLUGIN\_FLAG\_USER\_MSG is specified, the meaning of the result depends on each plug-in. If PLUGIN\_FLAG\_QUERY\_STATUS is specified, the result is a combination of the following values.

| Value | Meaning |
| --- | --- |
| STATUS\_ENABLED | The plug-in is enabled. |
| STATUS\_LATCHED | The plug-in is checked. |

## Return Values

If the plug-in is found, the return value is S\_OK. With PLUGIN\_FLAG\_EXEC\_COMMAND, this is also so if the command of the plug-in is disabled and nothing is run. If the plug-in is not loaded in EmEditor, the return value is E\_CANNOT\_FIND\_PLUGIN. If PLUGIN\_FLAG\_USER\_MSG is specified and the plug-in does not export the PlugInProc function, the return value is E\_NOTIMPL.

## Examples

The following example runs the Word Count plug-in, and displays a message if the plug-in is not found.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const HRESULT hr = Editor_ExecPlugin( hwndView, L"WordCount.dll", PLUGIN_FLAG_EXEC_COMMAND, 0, 0, NULL );
	if( hr == E_CANNOT_FIND_PLUGIN ){
		MessageBoxW( hwndView, L"The plug-in is not found.", L"My Plug-in", MB_OK );
	}
}
```

The code replaces the functions with the same names in `MyPlugin.cpp` of [Your First Plug-in (Tutorial)](../tutorial/first_plugin).

## Version

Supported on EmEditor Professional Version 15.5 or later.
