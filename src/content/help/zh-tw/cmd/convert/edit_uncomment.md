# 取消註解命令

## 摘要

刪除選定區域或目前的行的註解標記。

## 說明

刪除選取的每一行開頭處的行註解標記。如果沒有選取範圍，這個命令會移除目前的行的行註解標記。如果選取範圍從行的中間開始或結束，這個命令會移除選取範圍開頭和結尾的區塊註解標記 (例如 `/*` 和 `*/`)。垂直選取或多重選取時，會分別取消註解每個選取範圍。

這個命令只有在目前的組態定義了註解標記，或使用 HTML 語法時才能使用。

## 運行方法

- 預設功能表: **轉換** \> **取消註解**
- [全部命令](../tools/all_commands): **轉換** \> **取消註解**
- 工具列: ![取消註解按鈕](../../images/edituncomment.webp)
- 狀態列: 無
- 預設捷徑: Ctrl+K, U

## 外掛程式命令ID

```
EEID_EDIT_UNCOMMENT (4372)
```

## 巨集

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4372);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4372
```
