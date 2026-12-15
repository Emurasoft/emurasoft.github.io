# 移除超連結命令

## 摘要

移除超連結。

## 說明

移除選取範圍中的超連結，並保留其連結文字。只有在選取了文字時才可使用此命令。

在 HTML 文件中，此命令會插入 HTML 標籤而不是 Markdown 語法。文件為唯讀時無法使用此命令。

## 運行方法

- 預設功能表: **編輯** \> **Markdown/HTML** \> **移除超連結**
- [全部命令](../tools/all_commands): **編輯** \> **Markdown/HTML** \> **移除超連結**
- 工具列: ![移除超連結](../../images/remove_hyperlinks.webp)
- 狀態列: 無
- 預設快速鍵: 無

## 外掛程式命令 ID

```
EEID_MARKDOWN_REMOVE_HYPERLINKS (23272)
```

## 巨集

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(23272);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 23272
```
