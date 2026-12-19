# 複製命令

## 摘要

複製選取內容或目前的行到剪貼簿。

## 說明

複製選取的文字到剪貼簿上。如果沒有選取文字，這個命令會複製目前的行。在這個命令之後，您可以透過把游標移動到另一個地方並且執行 [**貼上** 命令](edit_paste) 來放置選取內容。

## 執行方法

- 預設功能表: **編輯** \> **複製**
- [全部命令](../tools/all_commands): **編輯** \> **複製** \> **複製**
- 工具列: ![複製按鈕](../../images/copy.webp)
- 狀態列: 無
- 預設捷徑: CTRL+C 或 CTRL+INSERT
- 預設捷徑 (Mac): ⌘C

## 外掛程式命令ID

```
EEID_EDIT_COPY (4127)
```

## 巨集

### \[JavaScript\]

```javascript
document.selection.Copy(eeCopyUnicode);
```

### \[VBScript\]

```vbscript
document.selection.Copy eeCopyUnicode
```
