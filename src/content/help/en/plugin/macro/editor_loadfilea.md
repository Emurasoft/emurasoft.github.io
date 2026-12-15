# Editor\_LoadFileA

Loads a specified file into EmEditor. The file name is specified as an ANSI
string. You can use this inline function or explicitly send the
[EE\_LOAD\_FILEA](../message/ee_load_filea) message.

```cpp
BOOL Editor_LoadFileA( HWND hwnd, LOAD_FILE_INFO_EX* pLoadFileInfo, LPCSTR szFileName );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`pLoadFileInfo`

Pointer to a [LOAD\_FILE\_INFO\_EX](../structure/load_file_info) structure. If this parameter is NULL, Editor\_LoadFileA will
open a file by a method predefined by the properties.

`szFileName`

Specifies a full path file name in bytes. If a non-existing file is
specified, Editor\_LoadFileA will fail.

## Return Values

If the command is enabled, the return value is nonzero. If the command is
not enabled, the return value is zero.
