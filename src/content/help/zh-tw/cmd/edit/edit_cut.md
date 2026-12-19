# 剪下命令

## 摘要

剪下選取內容或目前的行到剪貼簿。

## 說明

剪下選取的文字並把它放到剪貼簿上。如果沒有選取文字，這個命令會剪下目前的行。在這個命令之後，您可以透過把游標移動到另一個地方並且執行 [**貼上** 命令](edit_paste) 來放置選取內容。

## 執行方法

- 預設功能表: **編輯** \> **剪下**
- [全部命令](../tools/all_commands): **編輯** \> **剪下** \> **剪下**
- 工具列: ![剪下按鈕](../../images/cut.webp)
- 狀態列: 無
- 預設捷徑: CTRL+X 或 SHIFT+DELETE
- 預設捷徑 (Mac): ⌘X

## 外掛程式命令ID

```
EEID_EDIT_CUT (4126)
```

## 巨集

### \[JavaScript\]

```javascript
document.selection.Cut();
```

### \[VBScript\]

```vbscript
document.selection.Cut
```
