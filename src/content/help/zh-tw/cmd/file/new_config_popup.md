# 新增 (快顯功能表) 命令

## 摘要

顯示快顯功能表，以建立指定組態的新檔案。

## 說明

這個命令會顯示一個快顯功能表，讓您選擇要使用的組態 (例如 Text、HTML、VBScript 等等)，然後用該組態建立一個新文件。該命令將不會立即在磁碟上建立新檔案。該檔案會在您輸入並選擇 [**儲存** 命令](file_save) 或 [**另存新檔** 命令](file_save_as) 之後才會被建立。

如果指定的組態被組態成模板檔案，該模板會被用作起始文件。一個模板檔案，新檔案的編碼以及換行方式都能在 [**新增檔案詳細** 對話方塊](../../dlg/properties/file/new_details/index) 中設定。要開啟該對話方塊，可以到按一下 [**目前的組態屬性** 按鈕](../tools/customize) (或按 ALT + ENTER)，選擇 [**檔案** 頁面](../../dlg/properties/file/index)，然後按一下 **新增檔案** 按鈕。

## 執行方法

- 預設功能表: 無
- [全部命令](../tools/all_commands): **檔案** \> **新增** \> **新增(快顯功能表)**
- 工具列: ![新文字檔](../../images/filenew.webp) (按一下箭頭)
- 狀態列: 無
- 預設捷徑: 無

## 外掛程式命令ID

```
EEID_NEW_CONFIG_POPUP (4281)
```

## 巨集

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4281);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4281
```
