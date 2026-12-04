# 刪除命令

## 摘要

刪除選取內容或刪除目前的游標右側的一個字元。

## 說明

刪除選定文字 (如果有選取的話)，或刪除游標右側的一個字元如果沒有任何文字被選取。

## 運行方法

- 預設功能表: **編輯** \> **刪除**
- [全部命令](../tools/all_commands): **編輯** \> **刪除**
\> **刪除右側字元**
- 工具列: ![刪除按鈕](../../images/delete.webp)
- 狀態列: 無
- 預設捷徑: SHIFT+BACKSPACE 或 DELETE

## 外掛程式命令ID

```
EEID_DELETE (4135)
```

## 巨集

### \[JavaScript\]

```javascript
document.selection.Delete(1);
```

### \[VBScript\]

```vbscript
document.selection.Delete 1
```
