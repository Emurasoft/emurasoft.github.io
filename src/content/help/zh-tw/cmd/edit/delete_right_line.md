# 刪除到行尾命令

## 摘要

從游標處刪除到行尾。

## 說明

從游標位置刪除文字，直到游標所在的邏輯行的行末。如果選取了文字，這個命令會刪除從選取範圍起點到選取範圍結尾所在邏輯行行末的文字。

## 執行方法

- 預設功能表: **編輯** \> **進階** \> **刪除到行尾**
- [全部命令](../tools/all_commands): **編輯** \> **刪除** \> **刪除到行尾**
- 工具列: 無
- 狀態列: 無
- 預設鍵盤快速鍵: 無

## 外掛程式命令ID

```
EEID_DELETE_RIGHT_LINE (4191)
```

## 巨集

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4191);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4191
```
