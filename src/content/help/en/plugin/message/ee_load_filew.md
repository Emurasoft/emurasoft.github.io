# EE\_LOAD\_FILEW

Loads a specified file into EmEditor. The file name is specified by a Unicode string. You can send this message explicitly or use the
[Editor\_LoadFileW](../macro/editor_loadfilew) inline function.

```cpp
EE_LOAD_FILEW
wParam = (WPARAM) (LOAD_FILE_INFO_EX*) pLoadFileInfo;
lParam = (LPARAM) (LPCWSTR) szFileName;
```

## Parameters

`pLoadFileInfo`

Pointer to a [LOAD\_FILE\_INFO\_EX or LOAD\_FILE\_INFO\_EX\_V2](../structure/load_file_info) structure. LOAD\_FILE\_INFO\_EX\_V2 also specifies the initial cursor position. If this parameter is NULL, EE\_LOAD\_FILEW uses the settings of the configuration, and the file replaces the active document. The `cbSize` member must be at least sizeof(LOAD\_FILE\_INFO\_EX); if it is smaller, no file is opened and the return value is zero.

`szFileName`

Specifies a full path file name. If the file does not exist, EmEditor creates an empty file with this name. If `pLoadFileInfo` is not NULL, EmEditor asks the user first, and EE\_LOAD\_FILEW fails if the user cancels. If you do not want this, check whether the file exists first.

## Return Values

If the file is opened successfully, the return value is nonzero. If the file
cannot be opened, the return value is zero.

If `pLoadFileInfo` is NULL and the file is already open, EmEditor activates its document, but the return value is zero.
