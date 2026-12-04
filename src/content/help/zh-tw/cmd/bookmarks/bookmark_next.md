# 轉到本組文件的下一個書籤命令

## 摘要

轉到目前的群組中的下一個書籤。

## 說明

把游標移動到目前的群組中的下一個書籤位置。如果在目前的文檔中不存在書籤，這個命令會去到下一個文檔的第一個書籤位置處。如果只有一個文檔有書籤，這個命令會直接去到那個文檔的第一個書籤位置處。

## 運行方法

- 預設功能表: **書籤** \> **目前的群組** \> **下一個書籤**
- [全部命令](../tools/all_commands): **書籤** \> **目前的群組** \> **下一個書籤**
- 工具列: ![轉到本組文件的下一個書籤](../../images/bookmarknext.webp)
- 狀態列: 無
- 預設捷徑: F2

## 外掛程式命令ID

```
EEID_BOOKMARK_NEXT (4321)
```

## 巨集

## \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4321);
```

## \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4321
```
