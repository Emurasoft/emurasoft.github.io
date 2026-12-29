# Editor\_QueryStringEx

Queries the string associated with the specified command. This inline function supports long file paths exceeding MAX\_PATH characters. You can use this inline function or explicitly send the [EE\_QUERY\_STRING\_EX](../message/ee_query_string_ex) message.

```cpp
HRESULT Editor_QueryStringEx( HWND hwnd, UINT nCmdID, LPWSTR pBuf, UINT cchBuf, UINT nFlags );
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

`pBuf`

Specifies the buffer to retrieve the string.

`cchBuf`

Specifies the size of the buffer in characters. The buffer must have at least MAX\_PATH characters.

`nFlags`

Specifies one of the following values.

| Value | Meaning |
| --- | --- |
| QUERY\_STRING\_LONG\_TITLE | Specifies the long version of the string is needed. |
| QUERY\_STRING\_SHORT\_TITLE | Specifies the short version of the string is needed. |

## Return Values

The return value is S\_OK if succeeded. Otherwise, the return value is a negative value.

## Examples

The following example displays the names of the plug-ins on the **Plug-ins** menu.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	std::wstring str;
	const int nCount = (int)Editor_Info( hwndView, EI_GET_CMD_LIST_SIZE, EEID_PLUG_IN1 );
	for( int i = 0; i < nCount; i++ ){
		WCHAR szName[MAX_PATH] = { 0 };
		if( SUCCEEDED( Editor_QueryStringEx( hwndView, EEID_PLUG_IN1 + i, szName, _countof( szName ), QUERY_STRING_SHORT_TITLE ) ) ){
			str += szName;
			str += L"\n";
		}
	}
	MessageBoxW( hwndView, str.c_str(), L"My Plug-in", MB_OK );
}
```

The code replaces the functions with the same names in `MyPlugin.cpp` of [Your First Plug-in (Tutorial)](../tutorial/first_plugin).

## Version

Supported on EmEditor Professional Version 20.6 or later.
