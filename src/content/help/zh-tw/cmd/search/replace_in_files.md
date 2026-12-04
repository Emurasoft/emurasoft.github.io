# 多檔取代命令

## 摘要

取代多個檔案中的文字。

## 說明

取代多個檔案中的文字。這個命令將顯示
[**多檔取代** 對話方塊](../../dlg/replace_in_files/index)。
指定一個要尋找的字串，一個取代的字串，檔案類型，一個要搜尋的資料夾，還有其他參數會開始在多個檔案中取代字串。如果
**儲存修改的檔案為打開狀態** 核取方塊已被勾選，檔案中的更改將不會馬上發生，但是所有已經取代的檔案將會保持打開，這樣，每一個檔案中的變更可以被撤銷，通過「復原」命令。

## 運行方法

- 預設功能表: **搜尋** \> **多檔取代**
- [全部命令](../tools/all_commands): **搜尋** \> **多檔尋找/取代** \> **多檔取代**
- 工具列: ![多檔取代](../../images/replaceinfiles.webp)
- 狀態列: 無
- 預設捷徑: CTRL+SHIFT+H

## 外掛程式命令ID

```
EEID_REPLACE_IN_FILES (4362)
```

## 巨集

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4362);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4362
```
