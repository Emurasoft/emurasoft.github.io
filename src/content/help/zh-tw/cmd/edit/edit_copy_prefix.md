# 複製為引用文字命令

## 摘要

將選取內容以引用文字複製到剪貼簿。

## 說明

與每行開頭的引用符號一起複製所選文字並把它放到剪貼簿上。在這個命令之後，您可以透過移動游標到不同的位置再執行 [**貼上** 命令](edit_paste) 來放置所選內容。

如果沒有選取文字、選取範圍為垂直選取或有多重選取，則無法使用此命令。

## 執行方法

- 預設功能表: **編輯** \> **複製為引用文字**
- [全部命令](../tools/all_commands): **編輯** \> **複製** \> **複製為引用文字**
- 工具列: 無
- 狀態列: 無
- 預設鍵盤快速鍵: 無

## 外掛程式命令ID

```
EEID_EDIT_COPY_PREFIX (4130)
```

## 巨集

### \[JavaScript\]

```javascript
document.selection.Copy(eeCopyQuotes);
```

### \[VBScript\]

```vbscript
document.selection.Copy eeCopyQuotes
```
