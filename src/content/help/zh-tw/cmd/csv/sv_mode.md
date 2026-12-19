# CSV (多個項目) 命令

## 摘要

把文件顯示為指定的分隔值模式 (多個項目)。

## 說明

把文件顯示為指定的分隔值模式。

如果在功能表中選取此命令時按住 Shift 鍵，將對群組中的所有文件執行此命令。按住 Shift 鍵時，功能表中的命令名稱後會顯示「(群組中的所有文件)」。

## 運行方法

- 預設功能表: **CSV** \> **(CSV 格式)**
- [全部命令](../tools/all_commands): **CSV** \> **(CSV 格式)**
- 工具列: ![CSV 按鈕](../../images/csv_mode.webp) (CSV 格式)
- 狀態列: 無
- 預設快速鍵: 無

## 外掛程式命令 ID

```
From EEID_SV_MODE through EEID_SV_MODE + 63 (from 22528 through 22528 + 63)
```

## 巨集

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(22528 + i); //i 是一個從 0 到 63 的整數
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 22528 + i 'i 是一個從 0 到 63 的整數
```
