# 刪除不需要的引號命令

## 摘要

刪除 CSV 文件中不需要的雙引號。

## 說明

刪除 CSV 文檔中不需要的雙引號。

如果在功能表中選取此命令時按住 Shift 鍵，將對群組中的所有文件執行此命令。按住 Shift 鍵時，功能表中的命令名稱後會顯示「(群組中的所有文件)」。

## 運行方法

- 預設功能表: **CSV** \> **進階** \> **刪除不需要的引號**
- [全部命令](../tools/all_commands): **CSV** \> **進階** \> **刪除不需要的引號**
- 工具列: ![CSV 轉換器工具列按鈕](../../images/convert_to.webp) \+ **刪除不需要的引號**
- 狀態列: 無
- 預設快速鍵: 無

## 外掛程式命令 ID

```
EEID_REMOVE_UNNECESSARY_QUOTES (3902)
```

## 巨集

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(3902);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 3902
```
