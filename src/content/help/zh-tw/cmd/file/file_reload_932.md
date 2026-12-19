# 使用日文 Shift JIS 重新載入 命令

## 摘要

使用日文 Shift JIS 編碼重新載入目前的檔案。

## 說明

這個命令會用日文 Shift JIS 從磁碟上重新載入目前的檔案。如果文件已被更改了，這個命令會用最新的內容來取代文件。如果文件在 EmEditor 中被更改了，那麼 EmEditor 會顯示一條提示訊息「你確定要放棄更改嗎?」。選擇 **Yes** 會放棄之前所做的修改，並且重新載入新的內容。選擇 **No** 會中止重新載入並讓您繼續編輯文件。

這個命令與舊版本的 EmEditor 相容。您也可以選擇 [**用編碼重新載入 (多個項目)** 命令](file_reload_defined) 來指定日文 Shift JIS。

## 執行方法

- 預設功能表: 無
- [全部命令](../tools/all_commands): **檔案** \> **重新載入** \> **日文 Shift JIS**
- 工具列: 無
- 狀態列: 無
- 預設捷徑: 無

## 外掛程式命令ID

```
EEID_FILE_RELOAD_932 (4263)
```

## 巨集

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4263);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4263
```
