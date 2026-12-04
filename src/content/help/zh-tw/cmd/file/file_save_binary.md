# 使用二進位編碼儲存(ASCII 檢視) 命令

## 摘要

使用二進位編碼(ASCII 檢視) 儲存目前的檔案。

## 說明

這個命令會用二進位編碼 (ASCII 視圖) 編碼儲存目前的檔案，除非文檔未命名。如果文檔還未被命名，會出現一個 **另存新檔** 對話方塊，讓您輸入一個檔案名來儲存檔案。

## 運行方法

- 預設功能表: 無
- [全部命令](../tools/all_commands): **檔案** \> **儲存** \> **用指定編碼儲存** \> **儲存為二進位(ASCII檢視)**
- 工具列: 無
- 狀態列: 無
- 預設捷徑: 無

## 外掛程式命令ID

```
EEID_FILE_SAVE_BINARY (4440)
```

## 巨集

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4440);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4440
```
