# 按字母降序排序命令

## 摘要

把目前的欄中的文字按字母降序方式排序。

## 說明

在目前的欄中以字母降序排序文字。如果文字不包含字母字元 (A-Z和a-z) ，這個命令會嘗試按數字值排序。

如果在功能表中選取此命令時按住 Shift 鍵，將對群組中的所有文件執行此命令。按住 Shift 鍵時，功能表中的命令名稱後會顯示「(群組中的所有文件)」。

## 運行方法

- 預設功能表: **排序** \> **Z 到 A 排序**
- [全部命令](../tools/all_commands): **排序** \> **Z 到 A 排序**
- 工具列: ![按字母降序排序](../../images/sortingz-a.webp)
- 狀態列: 無
- 預設捷徑: 無

## 外掛程式命令ID

```
EEID_SORT_TEXT_D (4478)
```

## 巨集

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4478);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4478
```
