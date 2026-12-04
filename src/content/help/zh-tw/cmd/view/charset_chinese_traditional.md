# 中文繁體字型命令

## 摘要

中文繁體字型顯示檔案。

## 說明

從字型分類中選擇繁體中文字型。每一個字型分類中的字型可以在 [**自訂字型** 對話方塊](../../dlg/properties/font/index) 中被設定。變更字型分類將不會改變打開檔案的編碼。如果您想要變更編碼并重新載入檔案，選擇 [**重新載入** (多個項目) 命令](../file/file_reload_defined)。

## 運行方法

- 預設功能表: **檢視** \> **字型類型** \> **繁體中文**
- [全部命令](../tools/all_commands): **檢視** \> **字型** \> **字型類別目錄** \> **繁體中文**
- 工具列: ![中文繁體字型](../../images/fontpopup.webp)
(點擊箭頭) \> **字型分類** \> **繁體中文**
- 狀態列: 無
- 預設捷徑: 無

## 外掛程式命令ID

```
EEID_CHARSET_CHINESE_TRADITIONAL (8709)
```

## 巨集

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(8709);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 8709
```
