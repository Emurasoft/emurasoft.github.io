# 重做命令

## 摘要

重做上一個復原的操作

## 說明

重做用 [**復原** 指令](edit_undo) 復原的操作。
如果您重複執行這一指令，您能夠重做多個連續的操作。

## 運行方法

- 預設功能表: **編輯** \> **重做**
- [全部命令](../tools/all_commands): **編輯** \> **重做**
- 工具列: ![重做按鈕](../../images/editredo.webp)
- 狀態列: 無
- 預設捷徑: CTRL+Y

## 外掛程式命令ID

```
EEID_EDIT_REDO (4125)
```

## 巨集

### \[JavaScript\]

```javascript
document.Redo();
```

### \[VBScript\]

```vbscript
document.Redo
```
