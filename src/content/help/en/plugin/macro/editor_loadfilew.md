# Editor\_LoadFileW

Loads a specified file into EmEditor. The file name is specified as a Unicode
string. You can use this inline function or explicitly send the
[EE\_LOAD\_FILEW](../message/ee_load_filew) message.

```cpp
BOOL Editor_LoadFileW( HWND hwnd, LOAD_FILE_INFO_EX* plfi, LPCWSTR szFileName
);
BOOL Editor_LoadFileW( HWND hwnd, LOAD_FILE_INFO_EX_V2* plfi, LPCWSTR szFileName
);
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`plfi`

Pointer to a [LOAD\_FILE\_INFO\_EX or LOAD\_FILE\_INFO\_EX\_V2](../structure/load_file_info) structure. Use LOAD\_FILE\_INFO\_EX\_V2 to specify the initial cursor position. If this parameter is NULL, Editor\_LoadFileW uses the settings of the configuration, and the file replaces the active document.

`szFileName`

Specifies a full path file name. If the file does not exist, EmEditor creates an empty file with this name. If `plfi` is not NULL, EmEditor asks the user first, and Editor\_LoadFileW fails if the user cancels. If you do not want this, check whether the file exists first.

## Return Values

If the file is opened successfully, the return value is nonzero. If the file
cannot be opened, the return value is zero.

If `plfi` is NULL and the file is already open, EmEditor activates its document, but the return value is zero.

## Examples

The following example opens the `hosts` file of Windows as UTF-8, and detects the encoding.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR szPath[MAX_PATH];
	GetSystemDirectoryW( szPath, _countof( szPath ) );
	wcscat_s( szPath, L"\\drivers\\etc\\hosts" );

	LOAD_FILE_INFO_EX lfi = { 0 };
	lfi.cbSize = sizeof( lfi );
	lfi.nCP = CODEPAGE_UTF8;
	lfi.bDetectUnicode = TRUE;
	lfi.bDetectUTF8 = TRUE;
	lfi.nFlags = LFI_ALLOW_NEW_WINDOW;   // opens the file in a new tab or window if necessary
	if( !Editor_LoadFileW( hwndView, &lfi, szPath ) ){
		MessageBoxW( hwndView, L"The file could not be opened.", L"My Plug-in", MB_OK | MB_ICONSTOP );
	}
}
```

The code replaces the functions with the same names in `MyPlugin.cpp` of [Your First Plug-in (Tutorial)](../tutorial/first_plugin).
