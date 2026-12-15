# Editor\_LoadFileW

Loads a specified file into EmEditor. The file name is specified as a Unicode
string. You can use this inline function or explicitly send the
[EE\_LOAD\_FILEW](../message/ee_load_filew) message.

```cpp
BOOL Editor_LoadFileW( HWND hwnd, LOAD_FILE_INFO_EX* pLoadFileInfo, LPCWSTR szFileName
);
BOOL Editor_LoadFileW( HWND hwnd, LOAD_FILE_INFO_EX_V2* pLoadFileInfo, LPCWSTR szFileName
);
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`pLoadFileInfo`

Pointer to a [LOAD\_FILE\_INFO\_EX or LOAD\_FILE\_INFO\_EX\_V2](../structure/load_file_info) structure. Use LOAD\_FILE\_INFO\_EX\_V2 to specify the initial cursor position. If this parameter is NULL, Editor\_LoadFileW will
open a file by a method predefined by the properties.

`szFileName`

Specifies a full path file name. If a non-existing file is
specified, Editor\_LoadFileW will fail.

## Return Values

If the command is enabled, the return value is nonzero. If the command is
not enabled, the return value is zero.
