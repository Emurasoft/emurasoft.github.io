# 擷取符合字串 (篩選工具列) 命令

## 摘要

擷取符合的字串到新的文件中。

## 說明

將符合的字串擷取到新文檔中。預設只會擷取每一行中第一個符合的字串。若要擷取所有符合的字串，請在 [**擷取選項** 命令](filterbar_extract_options) 所顯示的 [**篩選擷取選項** 對話方塊](../../dlg/filter_extract_options/index) 中選擇 **擷取所有符合的字串**。

此命令也可在快速檢視模式下使用。如果篩選仍在運行，EmEditor 會等待篩選完成。

此命令只有在顯示篩選工具列時才能使用。

## 運行方法

- 預設功能表: 無
- [全部命令](../tools/all_commands): **搜尋** \> **篩選工具列** \> **擷取符合字串**
- 工具列: ![抽出符合字串](../../images/extract_all.webp) (篩選工具列) \> **抽出符合字串**
- 狀態列: 無
- 預設快速鍵: 無

## 外掛程式命令ID

```
EEID_FILTERBAR_EXTRACT_MATCHES (4084)
```

## 巨集

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4084);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4084
```
