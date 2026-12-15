# Editor\_InsertFileW

Inserts the specified file contents at the cursor. The file name is specified
as a Unicode string. You can use this inline function or explicitly send the
[EE\_INSERT\_FILEW message](../message/ee_insert_filew).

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

If the command is successful, the return value is nonzero. If the command
is not successful, the return value is zero.
