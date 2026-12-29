# Editor\_QueryString

Queries the string associated with the specified command. You can use this inline function or explicitly send the [EE\_QUERY\_STRING](../message/ee_query_string) message.

```cpp
BOOL Editor_QueryString( HWND hwnd, UINT nCmdID, LPWSTR psz, BOOL bShortTitle = FALSE );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`nCmdID`

Specifies the command ID of the string to retrieve. The following commands can be used. Other command lists, such as External Tools, recently closed files, pinned files and folders, favorites, markers, and the Clipboard history, also return their strings. See the
**[Command Reference](../../cmd/index)** for details.

| nID | Command Name | Return Value |
| --- | --- | --- |
| 4609 through 4609 + 63 | [**List of Recent Documents**](../../cmd/file/file_mru_file1) | file path and name |
| 4864 through 4864 + 63 | [**List of Recent Files to Insert**](../../cmd/insert/file_mru_insert1) | file path and name |
| 4992 through 4992 + 63 | [**List of Recent Folders**](../../cmd/file/file_mru_folder1) | file path and name |
| 5376 through 5376 + 255 | **[Documents List command](../../cmd/window/window_menu)** | window title |
| 5632 through 5632 + 255 | **[Plug-ins List command](../../cmd/tools/plug_in1)** | plug-in file name |
| 6656 through 6656 + 255 | [**List of Encodings to Reload command**](../../cmd/file/file_reload_defined) | encoding name |
| 7680 through 7680 + 255 | [**List of Encodings to Save**](../../cmd/file/file_save_defined) | encoding name |
| 9216 through 9216 + 1023 | **[Macros List command](../../cmd/macros/macro1)** | macro path and name |

The table shows the long version. The short version is the name of the plug-in, the title of the macro, or the file name without the path.

`bShortTitle`

Specifies whether the short version of the string is needed in certain
commands.

`psz`

Specifies the buffer to retrieve the string. The buffer must be at least MAX\_PATH characters.

## Return Values

If the command ID is valid, the return value is nonzero. Otherwise, the return value is zero.

## Examples

The following example displays the last file that was opened. `EEID_FILE_MRU_FILE1` is the first command of the list of recent documents.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR szPath[MAX_PATH] = { 0 };
	if( Editor_QueryString( hwndView, EEID_FILE_MRU_FILE1, szPath ) && szPath[0] ){
		MessageBoxW( hwndView, szPath, L"My Plug-in", MB_OK );
	}
}
```

The code replaces the functions with the same names in `MyPlugin.cpp` of [Your First Plug-in (Tutorial)](../tutorial/first_plugin).

## Version

Supported on EmEditor Professional Version 7.00 or later.
