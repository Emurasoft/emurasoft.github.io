# 刪除單字命令

## 摘要

刪除目前的游標位置處的單字。

## 說明

刪除游標處的單字，包括單字後面的空格。如果在游標位置處沒有文字的話，這個命令將刪除空格。如果選取了文字，這個命令會刪除選取範圍。

## 運行方法

- 預設功能表: 無
- [全部命令](../tools/all_commands): **編輯** \> **刪除**
\> **刪除單字**
- 工具列: 無
- 狀態列: 無
- 預設鍵盤快速鍵: CTRL+SHIFT+DELETE
- 預設鍵盤快速鍵 (Mac): ⌥⇧⌦

## 外掛程式命令ID

```
EEID_DELETE_WORD (4194)
```

## 巨集

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4194);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4194
```
