# 設置書籤命令

## 摘要

在目前的行設置一個書籤。

## 說明

在目前的行設置書籤。

如果已選取文字，這個命令會在每個選取行設置書籤，包括多重選取中的所有選取範圍，以及選取的儲存格所在的行。被篩選隱藏的行不會變更。

## 運行方法

- 預設功能表: 無
- [全部命令](../tools/all_commands): **書籤** \> **設定書籤**
- 工具列: 無
- 狀態列: 無
- 預設鍵盤快速鍵: 無

## 外掛程式命令ID

```
EEID_BOOKMARK_SET (4353)
```

## 巨集

### \[JavaScript\]

```javascript
document.selection.SetBookmark();
```

### \[VBScript\]

```vbscript
document.selection.SetBookmark
```
