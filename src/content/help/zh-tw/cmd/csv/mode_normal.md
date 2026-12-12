# 標準模式命令

## 摘要

結束分隔值檢視模式。

## 說明

清除 CSV (逗號分隔)，TSV (Tab分隔)，和 DSV (使用者定義的分隔符分隔) 模式。

如果在功能表中選取此命令時按住 Shift 鍵，將對群組中的所有文件執行此命令。按住 Shift 鍵時，功能表中的命令名稱後會顯示「(群組中的所有文件)」。

## 運行方法

- 預設功能表: **CSV** \> **標準模式**
- [全部命令](../tools/all_commands): **CSV** \> **標準模式**
- 工具列: ![標準模式](../../images/default_mode.webp)
- 狀態列: 無
- 預設捷徑: 無

## 外掛程式命令ID

```
EEID_MODE_NORMAL (4472)
```

## 巨集

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4472);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4472
```
