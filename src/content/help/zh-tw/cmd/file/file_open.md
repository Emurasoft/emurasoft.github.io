# 開啟命令

## 摘要

開啟一個已存在的檔案。

## 說明

這個命令顯示 **打開** 對話方塊，并讓您能選擇一個您想要用 EmEditor 打開的檔案。通常，檔案會在一個新的標籤中打開。但是，如果目前的標籤是無標題的并且沒有輸入任何字元，那么檔案會在目前的標籤中打開。如果您想要每次都有目前的標籤打開檔案的話，請使用 [**關閉和開啟** 命令](file_close_open)。

## 運行方法

- 預設功能表: **檔案** \> **開啟**
- [全部命令](../tools/all_commands): **檔案** \> **開啟** \> **開啟**
- 工具列: ![開啟按鈕](../../images/fileopen.webp)
- 狀態列: 無
- 預設捷徑: CTRL+O

## 外掛程式命令ID

```
EEID_FILE_OPEN (4097)
```

## 巨集

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4097);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4097
```
