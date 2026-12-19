# 重複行命令

## 摘要

重複目前的邏輯行。

## 說明

在目前的邏輯行下方插入該行的副本。如果有選取範圍，選取範圍內的所有邏輯行都會被複製到選取範圍的下方。在 CSV 模式下選取了儲存格時，會複製所選儲存格所在的行。

## 執行方法

- 預設功能表: **插入** \> **複製行**
- [全部命令](../tools/all_commands): **插入** \> **複製行**
- 工具列: ![重複行](../../images/duplicateline.webp)
- 狀態列: 無
- 預設捷徑: CTRL+SHIFT+Y
- 預設捷徑 (Mac): ⌥⇧⌘↓

## 外掛程式命令ID

```
EEID_DUPLICATE_LINE (4328)
```

## 巨集

### \[JavaScript\]

```javascript
document.selection.DuplicateLine();
```

### \[VBScript\]

```vbscript
document.selection.DuplicateLine
```
