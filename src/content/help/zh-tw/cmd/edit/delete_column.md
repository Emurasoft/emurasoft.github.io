# 刪除欄命令

## 摘要

刪除選取的欄或目前的欄。

## 說明

刪除選取的欄或目前的欄。只有在 CSV 模式或二進位(十六進位檢視)中才可使用此命令；如果文件為唯讀或設定了僅編輯選定區域，則無法使用此命令。

## 運行方法

- 預設功能表: 無
- [全部命令](../tools/all_commands): **編輯** \> **刪除** \> **刪除欄**
- 工具列: 無
- 狀態列: 無
- 預設捷徑: 無

## 外掛程式命令 ID

```
EEID_DELETE_COLUMN (3962)
```

## 巨集

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(3962);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 3962
```
