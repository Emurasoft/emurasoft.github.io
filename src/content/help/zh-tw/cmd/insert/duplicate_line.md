# 重複行命令

## 摘要

重複目前的邏輯行。

## 說明

在目前的游標位置下方插入目前的邏輯行的副本。

## 運行方法

- 預設功能表: **插入** \> **複製行**
- [全部命令](../tools/all_commands): **插入** \> **複製行**
- 工具列: ![重複行](../../images/duplicateline.webp)
- 狀態列: 無
- 預設捷徑: CTRL+SHIFT+Y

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
