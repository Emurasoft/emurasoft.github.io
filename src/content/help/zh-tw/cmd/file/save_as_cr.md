# 僅儲存換行字元為CR 命令

## 摘要

僅儲存換行字元為CR。

## 說明

這個命令會在儲存文檔之前把所有新行轉換成僅 CR 的換行方式 (Macintosh)。如果文檔沒有標題，則會出現一個 **另存新檔** 對話方塊，讓您能輸入一個檔案名來儲存檔案。

## 運行方法

- 預設功能表: 無
- [全部命令](../tools/all_commands): **檔案** \> **儲存** \> **用不同的換行字元儲存** \> **僅儲存為CR**
- 工具列: 無
- 狀態列: 無
- 預設捷徑: 無

## 外掛程式命令ID

```
EEID_SAVE_AS_CR (4106)
```

## 巨集

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4106);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4106
```
