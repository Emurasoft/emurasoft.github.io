# 轉到本組文件的上一個書籤命令

## 摘要

轉到目前的群組中的上一個書籤。

## 說明

把游標移動到目前的群組中的上一個書籤位置。如果在目前的文檔中不存在書籤，這個命令會轉到上一個文檔的最后一個書籤位置處。如果只有一個文檔有書籤，這個命令會直接轉到那個文檔的最后一個書籤位置處。

## 運行方法

- 預設功能表: **書籤** \> **目前的群組** \> **上一個書籤**
- [全部命令](../tools/all_commands): **書籤** \> **目前的群組** \> **上一個書籤**
- 工具列: ![轉到本組文件的上一個書籤](../../images/bookmarkprev.webp)
- 狀態列: 無
- 預設捷徑: SHIFT+F2

## 外掛程式命令ID

```
EEID_BOOKMARK_PREV (4322)
```

## 巨集

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4322);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4322
```
