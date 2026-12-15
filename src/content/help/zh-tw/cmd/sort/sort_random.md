# 隨機排序命令

## 摘要

隨機排序各行。

## 說明

以隨機順序排序各行。如果選取了多行，只會排序選取的行；否則會排序文件中的所有行。不會比較任何欄。這個命令在唯讀文件中，或有行被隱藏時 (例如被篩選隱藏) 無法使用。

如果在功能表中選取此命令時按住 Shift 鍵，將對群組中的所有文件執行此命令。按住 Shift 鍵時，功能表中的命令名稱後會顯示「(群組中的所有文件)」。

## 運行方法

- 預設功能表: **排序** \> **隨機排序**
- [全部命令](../tools/all_commands): **排序** \> **隨機排序**
- 工具列: ![隨機排序](../../images/sort_random.webp)
- 狀態列: 無
- 預設捷徑: 無

## 外掛程式命令ID

```
EEID_SORT_RANDOM (4003)
```

## 巨集

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4003);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4003
```
