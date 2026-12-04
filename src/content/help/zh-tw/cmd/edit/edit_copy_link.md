# 複製連結命令

## 摘要

複製一個超連結到剪貼簿。

## 說明

複製游標處的一個超連結字串并把它貼上到剪貼簿上。在這個指令之後，您可以通過把游標移動到另一個地方并運行 [**貼上** 命令](edit_paste) 來放置選取內容。

## 運行方法

- 預設功能表: **編輯** \> **複製連結**
- [全部命令](../tools/all_commands): **編輯** \> **複製**
\> **複製連結**
- 工具列: 無
- 狀態列: 無
- 預設鍵盤快速鍵: 無

## 外掛程式命令ID

```
EEID_EDIT_COPY_LINK (4140)
```

## 巨集

### \[JavaScript\]

```javascript
document.selection.CopyLink();
```

### \[VBScript\]

```vbscript
document.selection.CopyLink
```
