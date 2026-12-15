# 貼為引文並包含換行字元命令

## 摘要

插入剪貼簿內容，在每行開頭加上引用字元，並在自動換行處插入換行字元。

## 說明

在游標位置貼上剪貼簿的內容，並在每行的開頭加上引用字元。引用字元可以在屬性對話方塊的 [**一般** 頁面](../../dlg/properties/general/index) 上的 **引用字元** 文字方塊中設定。這個命令也會在換行位置插入換行字元。如果文件沒有換行，這個命令會貼上內容而不插入換行字元。在這個命令之前，用 [**複製** 命令](edit_copy) 或 [**剪下** 命令](edit_cut) 來把文字放到剪貼簿中。

如果在屬性對話方塊中的 [**一般** 頁面](../../dlg/properties/general/index) 上的 **貼為系統預設編碼** 核取方塊被勾選，這個命令會用 [**系統預設編碼**](../../glossary/systemdefaultencoding)，否則會用 Unicode。

## 運行方法

- 預設功能表: 無
- [全部命令](../tools/all_commands): **編輯** \> **貼上** \> **貼為引文並包含換行字元**
- 工具列: 無
- 狀態列: 無
- 預設鍵盤快速鍵: 無

## 外掛程式命令ID

```
EEID_PASTE_PREFIX_RETURN (4134)
```

## 巨集

### \[JavaScript\]

```javascript
document.selection.Paste(eeCopyQuotes | eeCopyNL);
```

### \[VBScript\]

```vbscript
document.selection.Paste eeCopyQuotes Or eeCopyNL
```
