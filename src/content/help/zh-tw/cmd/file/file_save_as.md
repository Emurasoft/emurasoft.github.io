# 另存新檔命令

## 摘要

使用一個新的名稱儲存目前的檔案。

## 說明

這個命令會顯示一個 **另存新檔** 對話方塊，讓您能輸入一個檔案名來儲存目前的被打開的檔案，并制定一個檔案類型，編碼，換行方式以及目標資料夾。

如果您想要用同樣的名稱來儲存一個已命名的檔案，請使用 [**儲存** 命令](file_save)。

## 運行方法

- 預設功能表: **檔案** \> **另存新檔**
- [全部命令](../tools/all_commands): **檔案** \> **儲存**
\> **另存新檔**
- 工具列: ![另存新檔](../../images/save_as.webp)
- 狀態列: 無
- 預設捷徑: 無

## 外掛程式命令ID

```
EEID_FILE_SAVE_AS (4100)
```

## 巨集

## \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4100);
```

## \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4100
```
