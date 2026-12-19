# 調整分隔符號位置 (僅可見行) 命令

## 摘要

僅在 CSV 文件的可見行上調整分隔符號位置。

## 說明

僅在 CSV 文件的可見行上調整分隔符號位置。

如果在功能表中選取此命令時按住 Shift 鍵，將對群組中的所有文件執行此命令。按住 Shift 鍵時，功能表中的命令名稱後會顯示「(群組中的所有文件)」。

## 執行方法

- 預設功能表: **CSV** \> **調整分隔符號位置 (僅可見行)**
- [全部命令](../tools/all_commands): **CSV** \> **調整分隔符號位置 (僅可見行)**
- 工具列: ![欄/分隔符號工具列按鈕](../../images/columns_separators.webp) \+ 調整分隔符號位置 (僅可見行)
- 狀態列: 無
- 預設快速鍵: 無

## 外掛程式命令 ID

```
EEID_ADJUST_COLUMN_VISIBLE (3901)
```

## 巨集

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(3901);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 3901
```
