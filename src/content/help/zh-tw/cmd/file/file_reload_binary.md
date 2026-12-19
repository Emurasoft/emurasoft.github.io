# 使用二進位編碼重新載入(ASCII 檢視) 命令

## 摘要

使用二進位編碼(ASCII 檢視) 重新載入目前的檔案。

## 說明

這個命令會用二進位 (ASCII 檢視) 編碼從磁碟上重新加載目前的檔案。如果文件已被更改了，這個命令會用最新的內容來取代文件。如果文件在 EmEditor 中被更改了，那麼 EmEditor 會顯示一條提示訊息"你確定要放棄更改嗎?"。選擇 **Yes** 會放棄之前所做的修改，並且重新載入新的內容。選擇 **No** 會中止重新載入並讓您繼續編輯文件。

## 執行方法

- 預設功能表: **檔案** \> **重新載入** \> **二進位(ASCII檢視)**
- [全部命令](../tools/all_commands): **檔案** \> **重新載入** \> **二進位(ASCII檢視)**
- 工具列: ![重新載入按鈕](../../images/reload.webp) (按一下箭頭) \> **二進位(ASCII檢視)**
- 狀態列: (在顯示的 **編碼** 上按兩下) \> **二進位(ASCII檢視)**
- 預設捷徑: 無

## 外掛程式命令ID

```
EEID_FILE_RELOAD_BINARY (4438)
```

## 巨集

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4438);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4438
```
