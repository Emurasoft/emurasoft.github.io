# 儲存格選擇模式命令

## 摘要

在 CSV 文件中切換儲存格選擇模式。

## 說明

在 CSV 文件中切換儲存格選擇模式。

如果在功能表中選取此命令時按住 Shift 鍵，將對群組中的所有文件執行此命令。按住 Shift 鍵時，功能表中的命令名稱後會顯示「(群組中的所有文件)」。

## 運行方法

- 預設功能表: **CSV** \> **儲存格選擇模式**
- [全部命令](../tools/all_commands): **CSV** \> **儲存格選擇模式**
- 工具列: ![儲存格選擇模式](../../images/cell_selection_mode.webp)
- 狀態列: 無
- 預設捷徑: 無

## 外掛程式命令ID

```
EEID_CSV_CELL_MODE (3959)
```

## 巨集

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(3959);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 3959
```
