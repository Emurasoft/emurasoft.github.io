# 儲存為日文 Shift JIS 命令

## 摘要

使用日文 Shift JIS 編碼儲存目前的檔案。

## 說明

這個命令會用日文 Shift JIS 編碼儲存目前的檔案，除非文檔未命名。如果文檔還未被命名，會出現一個 **另存新檔** 對話方塊，讓您輸入一個檔案名來儲存檔案。

這個命令與舊版本的 EmEditor 兼容。您還可以使用 [**以指定編碼儲存 (多個項目)** 命令](file_save_defined) 并指定日文 Shift JIS。

## 運行方法

- 預設功能表: 無
- [全部命令](../tools/all_commands): **檔案** \> **儲存** \> **用指定編碼儲存** \> **儲存為日語Shift JIS**
- 工具列: 無
- 狀態列: 無
- 預設捷徑: 無

## 外掛程式命令ID

```
EEID_FILE_SAVE_932 (4265)
```

## 巨集

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4265);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4265
```
