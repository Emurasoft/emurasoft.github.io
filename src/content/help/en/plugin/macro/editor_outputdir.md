# Editor\_OutputDir

Sets the current directory for the Output Bar. You can use this inline function or explicitly send the [EE\_OUTPUT\_DIR](../message/ee_output_dir) message.

```cpp
BOOL Editor_OutputDir( HWND hwnd, LPCWSTR pszCurrDir );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`pszCurrDir`

Specifies the current directory. This information is necessary if the text contains a relative path that can be jumped only from the current directory.

## Return Values

The return value is not used.

## Examples

The following example writes a message of a compiler to the Output bar. The file name has no path, so the current directory is necessary to jump to the file with a double-click.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_OutputDir( hwndView, L"C:\\Projects\\Hello" );
	Editor_OutputString( hwndView, L"main.cpp(12): error C2065: 'x': undeclared identifier\r\n", FLAG_OPEN_OUTPUT );
}
```

The code replaces the functions with the same names in `MyPlugin.cpp` of [Your First Plug-in (Tutorial)](../tutorial/first_plugin).

## Version

Supported on EmEditor Version 7.00 or later.
