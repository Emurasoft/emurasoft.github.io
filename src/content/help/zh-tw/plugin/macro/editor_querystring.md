# Editor\_QueryString

查詢與指定的命令相關聯的字串。您能直接用該內嵌函式或明確地傳送 [EE\_QUERY\_STRING](../message/ee_query_string) 訊息。

```cpp
BOOL Editor_QueryString( HWND hwnd, UINT nCmdID, LPWSTR psz, BOOL bShortTitle = FALSE );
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

`bShortTitle`

指定是否在特定命令中需要字串的簡短版本。

`psz`

指定要檢索字串的緩衝區。緩衝區必須至少有 MAX\_PATH 個字元。

## 返回值

如果命令 ID 有效，返回值是非零。否則的話，返回值是零。

## 範例

以下範例會顯示上次開啟的檔案。`EEID_FILE_MRU_FILE1` 是最近使用的文件清單的第一個命令。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR szPath[MAX_PATH] = { 0 };
	if( Editor_QueryString( hwndView, EEID_FILE_MRU_FILE1, szPath ) && szPath[0] ){
		MessageBoxW( hwndView, szPath, L"My Plug-in", MB_OK );
	}
}
```

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。

## 支援版本

支援 EmEditor 7.00 或之後的版本。
