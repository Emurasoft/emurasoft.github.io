# 欄標題 0 命令

## 摘要

取消凍結欄標題。

## 說明

取消凍結欄標題 (行)。列標題不會變更；若要取消凍結列標題，請使用 [列標題 0](row_heading_reset)。

如果在功能表中選取此命令時按住 Shift 鍵，將對群組中的所有文件執行此命令。按住 Shift 鍵時，功能表中的命令名稱後會顯示「(群組中的所有文件)」。

## 運行方法

- 預設功能表: **CSV** \> **標題（凍結窗格）** \> **欄標題 0**
- [全部命令](../tools/all_commands): **CSV** \> **標題（凍結窗格）** \> **欄標題 0**
- 工具列: ![標題快顯](../../images/heading.webp) \+ **欄標題 0**
- 狀態列: 無
- 預設快速鍵: 無

## 外掛程式命令 ID

```
EEID_HEADING_RESET (3882)
```

## 巨集

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(3882);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 3882
```
