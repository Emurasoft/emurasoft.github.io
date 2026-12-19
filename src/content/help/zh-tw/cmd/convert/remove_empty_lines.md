# 刪除空行命令

## 摘要

刪除選取範圍內或整個文件中的空行。

## 說明

刪除選區內或整個文件中的空行。只含有空格或 Tab 的行不會被刪除。

## 執行方法

- 預設功能表: **編輯** \> **進階** \> **刪除空行**
- [全部命令](../tools/all_commands): **轉換** \> **刪除空行**
- 工具列: 無
- 狀態列: 無
- 預設捷徑: 無

## 外掛程式命令ID

```
EEID_REMOVE_EMPTY_LINES (4029)
```

## 巨集

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4029);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4029
```
