# Editor\_LoadFileA

Loads a specified file into EmEditor. The file name is specified as an ANSI
string. You can use this inline function or explicitly send the
[EE\_LOAD\_FILEA](../message/ee_load_filea) message.

```cpp
BOOL Editor_LoadFileA( HWND hwnd, LOAD_FILE_INFO_EX* plfi, LPCSTR szFileName );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`plfi`

Pointer to a [LOAD\_FILE\_INFO\_EX](../structure/load_file_info) structure. If this parameter is NULL, Editor\_LoadFileA uses the settings of the configuration, and the file replaces the active document.

`szFileName`

Specifies a full path file name in bytes. If the file does not exist, EmEditor creates an empty file with this name. If `plfi` is not NULL, EmEditor asks the user first, and Editor\_LoadFileA fails if the user cancels. If you do not want this, check whether the file exists first.

## Return Values

If the file is opened successfully, the return value is nonzero. If the file
cannot be opened, the return value is zero.

If `plfi` is NULL and the file is already open, EmEditor activates its document, but the return value is zero.
