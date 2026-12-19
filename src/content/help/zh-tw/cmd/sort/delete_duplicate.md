# 刪除重複行命令

## 摘要

在選取內容或整個文件中刪除重複行。

## 說明

刪除已選取文字或整個文件內的重複行。重複行第一個執行個體將被保留。這個命令在唯讀文件中，或有行被隱藏時 (例如被篩選隱藏) 無法使用。

如果在功能表中選取此命令時按住 Shift 鍵，將對群組中的所有文件執行此命令。按住 Shift 鍵時，功能表中的命令名稱後會顯示「(群組中的所有文件)」。

## 執行方法

- 預設功能表: **排序** \> **刪除重複行**
- [全部命令](../tools/all_commands): **排序** \> **刪除重複行**
- 工具列: ![刪除重複行](../../images/deleteduplicatelines.webp)
- 狀態列: 無
- 預設捷徑: 無

## 外掛程式命令ID

```
EEID_DELETE_DUPLICATE (4564)
```

## 巨集

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4564);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4564
```
