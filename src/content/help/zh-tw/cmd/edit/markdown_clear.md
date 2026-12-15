# 清除所有格式命令

## 摘要

清除所選文字的粗體、斜體和程式碼格式。

## 說明

清除所選文字的粗體、斜體和程式碼格式。只有在選取了文字時才可使用此命令。

在 HTML 文件中，此命令會插入 HTML 標籤而不是 Markdown 語法。文件為唯讀時無法使用此命令。

## 運行方法

- 預設功能表: **編輯** \> **Markdown/HTML** \> **清除所有格式**
- [全部命令](../tools/all_commands): **編輯** \> **Markdown/HTML** \> **清除所有格式**
- 工具列: ![清除所有格式](../../images/markdown_clear.webp)
- 狀態列: 無
- 預設快速鍵: 無

## 外掛程式命令 ID

```
EEID_MARKDOWN_CLEAR (23276)
```

## 巨集

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(23276);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 23276
```
