# 重設書籤命令

## 摘要

清除目前的行的書籤。

## 說明

清除目前的行的書籤。

如果已選取文字，這個命令會清除每個選取行的書籤，包括多重選取中的所有選取範圍，以及選取的儲存格所在的行。被篩選隱藏的行不會變更。

## 執行方法

- 預設功能表: 無
- [全部命令](../tools/all_commands): **書籤** \> **重設書籤**
- 工具列: 無
- 狀態列: 無
- 預設鍵盤快速鍵: 無

## 外掛程式命令ID

```
EEID_BOOKMARK_RESET (4354)
```

## 巨集

### \[JavaScript\]

```javascript
document.selection.ClearBookmark();
```

### \[VBScript\]

```vbscript
document.selection.ClearBookmark
```
