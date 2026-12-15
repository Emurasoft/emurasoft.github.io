# 刪除左側單字命令

## 摘要

刪除游標左側的單字。

## 說明

刪除從游標位置到 [**左移一個單字** 命令](left_word) 會將游標移到的位置之間的文字。如果選取了文字，這個命令會刪除選取範圍。

## 運行方法

- 預設功能表: 無
- [全部命令](../tools/all_commands): **編輯** \> **刪除**
\> **刪除左側單字**
- 工具列: 無
- 狀態列: 無
- 預設鍵盤快速鍵: CTRL+BACKSPACE
- 預設鍵盤快速鍵 (Mac): ⌥⌫

## 外掛程式命令ID

```
EEID_DELETE_LEFT_WORD (4280)
```

## 巨集

### \[JavaScript\]

```javascript
document.selection.WordLeft(true,1);
document.selection.Delete(1);
```

### \[VBScript\]

```vbscript
document.selection.WordLeft true,1
document.selection.Delete 1
```
