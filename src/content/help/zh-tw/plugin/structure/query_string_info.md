# QUERY\_STRING\_INFO

用於 [EE\_QUERY\_STRING\_EX 訊息](../message/ee_query_string_ex) 中。

```cpp
typedef struct _QUERY_STRING_INFO {
	UINT cbSize;
	UINT nCmdID;
	UINT nFlags;
	UINT cchBuf;
	LPWSTR pBuf;
} QUERY_STRING_INFO;
```

## 成員

`cbSize`

以位元組為單位的資料結構大小。把這個成員設為 sizeof( QUERY\_STRING\_INFO )。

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

`nFlags`

指定以下值之一。

| 值 | 含義 |
| --- | --- |
| QUERY\_STRING\_LONG\_TITLE | 指定需要該字串的長版本。 |
| QUERY\_STRING\_SHORT\_TITLE | 指定需要該字串的簡短版本。 |

`cchBuf`

指定以字元為單位的緩衝區大小。緩衝區必須至少有 MAX\_PATH 個字元。

`pBuf`

指定用於檢索字串的緩衝區。

## 支援版本

支援 EmEditor Professional Version 20.6 或之後的版本。
