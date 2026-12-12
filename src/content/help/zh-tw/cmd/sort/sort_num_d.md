# 按數字降序排序命令

## 摘要

把目前的欄中的數字按降序方式排序。

## 說明

在目前的欄中以降序來排列數字。這個命令對非數字的字元不起作用。

如果在功能表中選取此命令時按住 Shift 鍵，將對群組中的所有文件執行此命令。按住 Shift 鍵時，功能表中的命令名稱後會顯示「(群組中的所有文件)」。

## 運行方法

- 預設功能表: **排序** \> **按數值大到小排序**
- [全部命令](../tools/all_commands): **排序** \> **按數值大到小排序**
- 工具列: ![按數字降序排序](../../images/sorting9-0.webp)
- 狀態列: 無
- 預設捷徑: 無

## 外掛程式命令ID

```
EEID_SORT_NUM_D (4480)
```

## 巨集

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4480);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4480
```
