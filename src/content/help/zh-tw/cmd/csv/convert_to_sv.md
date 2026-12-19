# 轉換為 CSV (多個項目) 命令

## 摘要

把目前的含有分隔值的文件或固定欄寬文件轉換為指定的分隔值文件 (多個項目)。

## 說明

把目前的含有分隔值的文件或固定欄寬文件轉換為指定的分隔值文件。

如果在功能表中選取此命令時按住 Shift 鍵，將對群組中的所有文件執行此命令。按住 Shift 鍵時，功能表中的命令名稱後會顯示「(群組中的所有文件)」。

## 執行方法

- 預設功能表: 無
- [全部命令](../tools/all_commands): **CSV** \> **轉換為** \> **(CSV 格式)**
- 工具列: 無
- 狀態列: 無
- 預設快速鍵: 無

## 外掛程式命令 ID

```
From EEID_CONVERT_TO_SV through EEID_CONVERT_TO_SV + 63 (from 22656 through 22656 + 63)
```

## 巨集

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(22656 + i); //i 是一個從 0 到 63 的整數
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 22656 + i 'i 是一個從 0 到 63 的整數
```
