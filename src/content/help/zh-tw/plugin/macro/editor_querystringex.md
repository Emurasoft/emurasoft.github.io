# Editor\_QueryStringEx

查詢與指定的命令相關聯的字串。此內嵌函式支援超過 MAX\_PATH 字元的長檔案路徑。您能直接用該內嵌函式或明確地傳送 [EE\_QUERY\_STRING\_EX](../message/ee_query_string_ex) 訊息。

```cpp
HRESULT Editor_QueryStringEx( HWND hwnd, UINT nCmdID, LPWSTR pBuf, UINT cchBuf, UINT nFlags );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`nCmdID`

指定要檢索的字串的命令 ID。可以使用下列命令。其他命令清單，例如外部工具、最近關閉的檔案、釘選的檔案和資料夾、我的最愛、標記和剪貼簿記錄，也會返回它們的字串。詳細資訊請參閱
**[命令參考](../../cmd/index)**。

| nID | 命令名稱 | 返回值 |
| --- | --- | --- |
| 4609 到 4609 + 63 | [**最近文件清單**](../../cmd/file/file_mru_file1) | 檔案路徑和名稱 |
| 4864 到 4864 + 63 | [**要插入的最近檔案清單**](../../cmd/insert/file_mru_insert1) | 檔案路徑和名稱 |
| 4992 到 4992 + 63 | [**最近資料夾清單**](../../cmd/file/file_mru_folder1) | 檔案路徑和名稱 |
| 5376 到 5376 + 255 | **[文件清單命令](../../cmd/window/window_menu)** | 視窗標題 |
| 5632 到 5632 + 255 | **[外掛程式清單命令](../../cmd/tools/plug_in1)** | 外掛程式檔案名稱 |
| 6656 到 6656 + 255 | [**要重新載入的編碼清單命令**](../../cmd/file/file_reload_defined) | 編碼名稱 |
| 7680 到 7680 + 255 | [**要儲存的編碼清單**](../../cmd/file/file_save_defined) | 編碼名稱 |
| 9216 到 9216 + 1023 | **[巨集清單命令](../../cmd/macros/macro1)** | 巨集路徑和名稱 |

此表格顯示的是完整版本。簡短版本是外掛程式的名稱、巨集的標題，或不含路徑的檔案名稱。

`pBuf`

指定用於檢索字串的緩衝區。

`cchBuf`

指定以字元為單位的緩衝區大小。緩衝區必須至少有 MAX\_PATH 個字元。

`nFlags`

指定以下值之一。

| 值 | 含義 |
| --- | --- |
| QUERY\_STRING\_LONG\_TITLE | 指定需要該字串的長版本。 |
| QUERY\_STRING\_SHORT\_TITLE | 指定需要該字串的簡短版本。 |

## 返回值

如果成功，則返回值為 S\_OK。否則，返回值為負值。

## 範例

以下範例會顯示 **外掛程式** 功能表中的外掛程式名稱。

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

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。

## 支援版本

支援 EmEditor Professional Version 20.6 或之後的版本。
