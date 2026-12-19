# 取代 >\> (搜尋工具列) 命令

## 摘要

切換搜尋工具列上的[取代 >>]按鈕的狀態。

## 說明

切換搜尋工具列上的「取代 >>」按鈕。這會讓搜尋工具列在尋找模式和取代模式之間切換。在取代模式下，搜尋工具列會顯示取代方塊以及 **取代下一個** 和 **全部取代** 按鈕。

此命令只有在顯示搜尋工具列時才能使用。

## 執行方法

- 預設功能表: 無
- [全部命令](../tools/all_commands): **搜尋**
\> **搜尋工具列** \> **取代 >>**
- 工具列: ![取代對話方塊](../../images/find_replace_dlg.webp) (搜尋工具列)
- 狀態列: 無
- 預設捷徑: 無

## 外掛程式命令ID

```
EEID_FINDBAR_REPLACE_DLG (4579)
```

## 巨集

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4579);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4579
```
