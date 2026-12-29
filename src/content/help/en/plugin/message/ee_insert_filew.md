# EE\_INSERT\_FILEW

Inserts the specified file contents at the cursor. The file name is specified
as a Unicode string. You can send this message explicitly or use the
[Editor\_InsertFileW](../macro/editor_insertfilew) inline function.

If text is selected, the contents of the file replace the selection.

```cpp
EE_INSERT_FILEW
wParam = (WPARAM) (LOAD_FILE_INFO_EX*) pLoadFileInfo;
lParam = (LPARAM) (LPCWSTR) szFileName;
```

## Parameters

`pLoadFileInfo`

Pointer to a [LOAD\_FILE\_INFO\_EX](../structure/load_file_info) structure. If this parameter is NULL, EE\_INSERT\_FILEW inserts the file in the encoding of the current configuration.

`szFileName`

Specifies a full path file name. If a non-existing file is specified, EE\_INSERT\_FILEW
will fail.

## Return Values

If the file does not exist, the return value is zero. Otherwise, the return value is usually nonzero, even if EmEditor could not read the file.
