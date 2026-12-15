# 複製為引用文字並取消選擇命令

## 摘要

將所選內容複製為引用文字，貼上至剪貼簿並取消選擇。

## 說明

將所選內容複製為引用文字到剪貼簿，並取消選擇該文字。這個命令等同於 [**複製為引用文字** 命令](edit_copy_prefix) 加 [**取消** 命令](escape)。 在這個命令之後，您可以通過把游標移動到不同的位置再運行 [**貼上** 命令](edit_paste) 來放置選取內容。

如果沒有選取文字、選取範圍為垂直選取或有多重選取，則無法使用此命令。

## 運行方法

- 預設功能表: 無
- [全部命令](../tools/all_commands): **編輯** \> **複製** \> **複製為引用文字並取消選擇**
- 工具列: 無
- 狀態列: 無
- 預設鍵盤快速鍵: CTRL+SHIFT+Q
- 預設鍵盤快速鍵 (Mac): ⌥⌘C

## 外掛程式命令ID

```
EEID_EDIT_COPY_PREFIX_DESELECT (4131)
```

## 巨集

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4131);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4131
```
