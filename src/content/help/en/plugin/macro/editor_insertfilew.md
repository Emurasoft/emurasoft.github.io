# Editor\_InsertFileW

Inserts the specified file contents at the cursor. The file name is specified
as a Unicode string. You can use this inline function or explicitly send the
[EE\_INSERT\_FILEW message](../message/ee_insert_filew).

If text is selected, the contents of the file replace the selection.

```cpp
BOOL Editor_InsertFileW( HWND hwnd, LOAD_FILE_INFO_EX* plfi, LPCWSTR
szFileName );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`plfi`

Pointer to a [LOAD\_FILE\_INFO\_EX](../structure/load_file_info) structure. If this parameter is NULL, Editor\_InsertFileW
inserts the file in the encoding of the current configuration.

`szFileName`

Specifies a full path file name. If a non-existing file is specified, Editor\_InsertFileW
will fail.

## Return Values

If the file does not exist, the return value is zero. Otherwise, the return value is usually nonzero, even if EmEditor could not read the file.

## Examples

The following example inserts the text of a file into the document at the cursor position.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR szPath[MAX_PATH];
	ExpandEnvironmentStringsW( L"%APPDATA%\\signature.txt", szPath, _countof( szPath ) );

	LOAD_FILE_INFO_EX lfi = { 0 };
	lfi.cbSize = sizeof( lfi );
	lfi.nCP = CODEPAGE_UTF8;
	lfi.bDetectUnicode = TRUE;
	lfi.bDetectUTF8 = TRUE;
	if( !Editor_InsertFileW( hwndView, &lfi, szPath ) ){
		MessageBoxW( hwndView, L"The file could not be inserted.", L"My Plug-in", MB_OK | MB_ICONSTOP );
	}
}
```

The code replaces the functions with the same names in `MyPlugin.cpp` of [Your First Plug-in (Tutorial)](../tutorial/first_plugin).
