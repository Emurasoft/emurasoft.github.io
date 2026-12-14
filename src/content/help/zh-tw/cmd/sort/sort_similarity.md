# 按相似度排序命令

## 摘要

依與目前欄中目前行的相似度排序。

## 說明

按與目前列的相似度對當前欄位的文本進行排序。

如果在功能表中選取此命令時按住 Shift 鍵，將對群組中的所有文件執行此命令。按住 Shift 鍵時，功能表中的命令名稱後會顯示「(群組中的所有文件)」。

## 運行方法

- 預設功能表: **排序** \> **按相似度排序**
- [全部命令](../tools/all_commands): **排序** \> **按相似度排序**
- 工具列: 無
- 狀態列: 無
- 預設快速鍵: 無

## 外掛程式命令ID

```
EEID_SORT_SIMILARITY (23286)
```

## 巨集

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(23286);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 23286
```
