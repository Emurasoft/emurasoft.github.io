# Editor\_SaveFileW

Saves the text to a specified file. The file name is specified as a Unicode string. You can use this inline function or explicitly send the
[EE\_SAVE\_FILEW](../message/ee_save_filew) message.

```cpp
BOOL Editor_SaveFileW( HWND hwnd, BOOL bReplace, LPWSTR szFileName );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`bReplace`

Specifies TRUE if the text will be saved under a specified name; the
file name EmEditor holds and the title shown on the EmEditor Window will be
changed. Specifies FALSE if the copy of the text is saved; the file name
EmEditor holds will not be changed.

`szFileName`

Specifies a full path file name. If this parameter is NULL, the user is prompted for a file name with the **Save As** dialog box.

## Return Values

If it is succeeded, the return value is nonzero. If it isn't succeeded, the
return value is zero.

## Examples

The following example saves a copy of the document to the `Temp` folder. The document keeps its name.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR szPath[MAX_PATH];
	GetTempPathW( _countof( szPath ), szPath );
	wcscat_s( szPath, L"copy.txt" );   // GetTempPathW() adds a backslash to the end
	if( !Editor_SaveFileW( hwndView, FALSE, szPath ) ){
		MessageBoxW( hwndView, L"The copy could not be saved.", L"My Plug-in", MB_OK | MB_ICONSTOP );
	}
}
```

The code replaces the functions with the same names in `MyPlugin.cpp` of [Your First Plug-in (Tutorial)](../tutorial/first_plugin).
