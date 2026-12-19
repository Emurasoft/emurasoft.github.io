# 列標題 0 命令

## 摘要

取消凍結列標題。

## 說明

取消凍結列標題 (欄)。這個命令只能在 CSV、TSV 或 DSV 模式下使用。

如果在功能表中選取此命令時按住 Shift 鍵，將對群組中的所有文件執行此命令。按住 Shift 鍵時，功能表中的命令名稱後會顯示「(群組中的所有文件)」。

## 執行方法

- 預設功能表: **CSV** \> **標題（凍結窗格）** \> **列標題 0**
- [全部命令](../tools/all_commands): **CSV** \> **標題（凍結窗格）** \> **列標題 0**
- 工具列: ![標題快顯](../../images/heading.webp) \+ **列標題 0**
- 狀態列: 無
- 預設快速鍵: 無

## 外掛程式命令 ID

```
EEID_ROW_HEADING_RESET (4091)
```

## 巨集

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4091);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4091
```
