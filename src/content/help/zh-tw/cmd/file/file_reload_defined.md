# 要重新載入的編碼清單命令

## 摘要

用一個指定的編碼(多個項目)重新載入目前的檔案。

## 說明

這個命令由多個功能表項目組成。您可以從預先定義的編碼中選取一個。這個命令會用指定的編碼從磁碟上重新載入目前的開啟的檔案。如果文件已被更改了，這個命令會用最新的內容來取代文件。如果文件在 EmEditor 中被更改了，那麼 EmEditor 會顯示一條提示訊息"你確定要放棄更改嗎?"。選擇 **Yes** 會放棄之前所做的修改，並且重新載入新的內容。選擇 **No** 會中止重新載入並讓您繼續編輯文件。

## 執行方法

- 預設功能表: **檔案** \> **重新載入** \> **(編碼)**
- [全部命令](../tools/all_commands): **檔案** \> **重新載入** \> **(編碼)**
- 工具列: ![重新載入按鈕](../../images/reload.webp) (下拉箭頭) \-
(編碼)
- 狀態列: 在顯示的編碼上按兩下 \- (編碼)
- 預設捷徑: 無

## 外掛程式命令ID

```
From EEID_FILE_RELOAD_DEFINED through EEID_FILE_RELOAD_DEFINED + 255 (from 6656 through 6656 + 255)
```

## 巨集

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(6656 + i);  // i 是一個從 0 到 255 的整數
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 6656 + i  ' i 是一個從 0 到 255 的整數
```
