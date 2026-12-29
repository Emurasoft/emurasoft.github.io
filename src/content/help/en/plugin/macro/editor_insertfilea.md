# Editor\_InsertFileA

Inserts the specified file contents at the cursor. The file name is specified
as an ANSI string. You can use this inline function or explicitly send the
[EE\_INSERT\_FILEA message](../message/ee_insert_filea).

If text is selected, the contents of the file replace the selection.

```cpp
BOOL Editor_InsertFileA( HWND hwnd, LOAD_FILE_INFO_EX* plfi, LPCSTR
szFileName );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`plfi`

Pointer to a [LOAD\_FILE\_INFO\_EX](../structure/load_file_info) structure. If this parameter is NULL, Editor\_InsertFileA
inserts the file in the encoding of the current configuration.

`szFileName`

Specifies a full path file name. If a non-existing file is specified, Editor\_InsertFileA
will fail.

## Return Values

If the file does not exist, the return value is zero. Otherwise, the return value is usually nonzero, even if EmEditor could not read the file.
