# 擷取選項 (篩選工具列) 命令

## 摘要

指定擷取符合字串命令的選項。

## 說明

指定擷取符合字串命令的選項。這個命令會顯示 [**篩選擷取選項** 對話方塊](../../dlg/filter_extract_options/index)，您可以在其中選擇 [**擷取符合字串** 命令](filterbar_extract_matches) 要擷取每一行中第一個符合的字串還是所有符合的字串，並指定分隔符號。

此命令只有在顯示篩選工具列時才能使用。

## 運行方法

- 預設功能表: 無
- [全部命令](../tools/all_commands): **搜尋** \> **篩選工具列** \> **擷取選項**
- 工具列: ![抽出選項](../../images/extract_all.webp) (篩選工具列) >  **抽出選項**
- 狀態列: 無
- 預設快速鍵: 無

## 外掛程式命令ID

```
EEID_FILTERBAR_EXTRACT_OPTIONS (4086)
```

## 巨集

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4086);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4086
```
