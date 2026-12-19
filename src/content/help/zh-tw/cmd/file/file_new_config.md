# 新增組態清單命令

## 摘要

用一個指定組態(多個項目)建立一個新檔案。

## 說明

這個命令由多個檔案項目組成。您可以從預先定義的組態中選取。這個命令會用指定的組態建立一個新檔案。您可以編輯，刪除，或在 [**定義組態** 對話方塊](../../dlg/configurations/index) 中新增組態。

如果在功能表中選取此命令時按住 Shift 鍵，新文件將在目前的視窗中取代目前的文件，而不是在新的索引標籤或視窗中開啟。按住 Shift 鍵時，功能表中的命令名稱後會顯示「(取代目前的文件)」。如果目前的文件是空白的新文件，因為無論如何都會被取代，所以不會顯示。

## 執行方法

- 預設功能表: **檔案** \> **新增** \> **(組態名稱)**
- [全部命令](../tools/all_commands): **檔案** \> **新增** \> **(組態名稱)**
- 工具列: ![新文字檔](../../images/filenew.webp) (按一下向下箭頭) \+ (組態名稱)
- 狀態列: 無
- 預設捷徑: 無

## 外掛程式命令ID

```
From EEID_FILE_NEW_CONFIG through EEID_FILE_NEW_CONFIG + 255 (from 7168 through 7168 + 255)
```

## 巨集

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(7168 + i);  // i 是一個從 0 到 255 的整數
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 7168 + i  ' i 是一個從 0 到 255 的整數
```
