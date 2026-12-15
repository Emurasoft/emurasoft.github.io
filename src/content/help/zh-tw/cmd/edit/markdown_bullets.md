# 項目符號命令

## 摘要

將所選的行設為項目符號清單，或將其還原為段落。

## 說明

將目前的行或選取的行設為項目符號清單的項目。在 Markdown 文件中，如果這些行已經是項目符號清單的項目，這個命令會將它們還原為段落。

在 HTML 文件中，此命令會插入 HTML 標籤而不是 Markdown 語法。文件為唯讀時無法使用此命令。

## 運行方法

- 預設功能表: **編輯** \> **Markdown/HTML** \> **項目符號**
- [全部命令](../tools/all_commands): **編輯** \> **Markdown/HTML** \> **項目符號**
- 工具列: ![項目符號按鈕](../../images/bullets.webp)
- 狀態列: 無
- 預設快速鍵: 無

## 外掛程式命令 ID

```
EEID_MARKDOWN_BULLETS (23266)
```

## 巨集

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(23266);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 23266
```
