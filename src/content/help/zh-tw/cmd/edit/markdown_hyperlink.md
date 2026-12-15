# 超連結命令

## 摘要

插入超連結。

## 說明

顯示 [**選擇位置** 對話方塊](../../dlg/select_location/index)，並插入指向指定位置的超連結。如果選取了文字，選取的文字會成為連結文字。

在 HTML 文件中，此命令會插入 HTML 標籤而不是 Markdown 語法。文件為唯讀時無法使用此命令。

## 運行方法

- 預設功能表: **編輯** \> **Markdown/HTML** \> **超連結**
- [全部命令](../tools/all_commands): **編輯** \> **Markdown/HTML** \> **超連結**
- 工具列: ![超連結按鈕](../../images/hyperlink.webp)
- 狀態列: 無
- 預設快速鍵: 無

## 外掛程式命令 ID

```
EEID_MARKDOWN_HYPERLINK (23271)
```

## 巨集

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(23271);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 23271
```
