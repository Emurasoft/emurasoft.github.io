# EE\_LOAD\_FILEA

Loads a specified file into EmEditor. The file name is specified by an ANSI
string. You can send this message explicitly or use the
[Editor\_LoadFileA](../macro/editor_loadfilea) inline function.

```cpp
EE_LOAD_FILEA
wParam = (WPARAM) (LOAD_FILE_INFO_EX*) pLoadFileInfo;
lParam = (LPARAM) (LPCSTR) szFileName;
```

## Parameters

`pLoadFileInfo`

Pointer to a [LOAD\_FILE\_INFO\_EX or LOAD\_FILE\_INFO\_EX\_V2](../structure/load_file_info) structure. If this parameter is NULL, EE\_LOAD\_FILEA will
open a file by a method predefined by the properties. The `cbSize` member must be at least sizeof(LOAD\_FILE\_INFO\_EX); if it is smaller, no file is opened and the return value is zero.

`szFileName`

Specifies a full path file name in bytes. If a non-existing file is
specified, EE\_LOAD\_FILEA will fail.

## Return Values

If the file is opened successfully, the return value is nonzero. If the file
cannot be opened, the return value is zero.
