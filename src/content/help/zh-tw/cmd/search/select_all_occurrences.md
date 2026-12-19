# 選取所有符合的結果命令

## 摘要

選取指定文字的所有符合結果。

## 說明

選擇目前的文件中所有與指定文字相符合的結果。指定的文字是選取的文字；如果沒有選取文字，則是游標所在的單字。只有在啟用多重選取時，才能使用此命令。

## 運行方法

- 預設功能表: **搜尋** \> **選取所有符合的結果**
- [全部命令](../tools/all_commands): **搜尋** \> **尋找/取代** \> **選取所有符合的結果**
- 工具列: ![選取所有符合結果](../../images/select_all_occurrences.webp)
- 狀態列: 無
- 預設捷徑: CTRL+Shift+A
- 預設捷徑 (Mac): ⇧⌘A

## 外掛程式命令ID

```
EEID_SELECT_ALL_OCCURRENCES (4603)
```

## 巨集

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4603);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4603
```
