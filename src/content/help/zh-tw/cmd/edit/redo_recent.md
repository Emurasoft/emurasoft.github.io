# 重做最近 (多個條目) 命令

## 摘要

重做到指定的操作為止。

## 說明

重做指定操作。

## 運行方法

- 預設功能表: 無
- [全部命令](../tools/all_commands): **編輯** \> **重做** \> **重做最近 (多個條目)**
- 工具列: ![重做向下箭頭](../../images/editredo.webp) (向下箭頭)
- 狀態列: 無
- 預設捷徑: 無

## 外掛程式命令ID

```
From EEID_REDO_RECENT through EEID_REDO_RECENT + 63 (from 22912 through 22912 + 63)
```

## 巨集

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(22912 + i); //i 是從 0 到 63 的整數
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 22912 + i 'i 是從 0 到 63 的整數
```
