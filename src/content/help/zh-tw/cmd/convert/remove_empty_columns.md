# 刪除空欄命令

## 摘要

刪除 CSV 文件中的空欄。

## 說明

刪除 CSV 文件中的空欄。空欄是指該欄中所有的儲存格都是空白，或只含有指定的 CSV 格式所定義的兩個引號 (通常是 "")。即使有選取範圍，這個命令也會檢查所有的欄。這個命令在唯讀文件中或僅編輯選定區域模式啟用時無法使用。

## 執行方法

- 預設功能表: 無
- [全部命令](../tools/all_commands): **轉換** \> **刪除空欄**
- 工具列: 無
- 狀態列: 無
- 預設快速鍵: 無

## 外掛程式命令ID

```
EEID_REMOVE_EMPTY_COLUMNS (4062)
```

## 巨集

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4062);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4062
```
