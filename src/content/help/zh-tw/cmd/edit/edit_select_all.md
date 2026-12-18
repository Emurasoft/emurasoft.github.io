# 全部選取命令

## 摘要

選取所有文字。

## 說明

選擇目前的文件中的所有字元。在 CSV 文件的儲存格選擇模式中，這個命令會選取所有儲存格。如果設定了標題行或標題欄，第一次全部選取不會包含它們，第二次全部選取才會將它們一併選取。

## 運行方法

- 預設功能表: **編輯** \> **全部選取**
- [全部命令](../tools/all_commands): **編輯** \> **延伸選取** \> **全部選取**
- 工具列: ![全選](../../images/edit_select_all.webp)
- 狀態列: 無
- 預設鍵盤快速鍵: CTRL+A
- 預設鍵盤快速鍵 (Mac): ⌘A

## 外掛程式命令ID

```
EEID_EDIT_SELECT_ALL (4136)
```

## 巨集

### \[JavaScript\]

```javascript
document.selection.SelectAll();
```

### \[VBScript\]

```vbscript
document.selection.SelectAll
```
