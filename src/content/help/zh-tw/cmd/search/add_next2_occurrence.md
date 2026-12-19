# 加入下下個符合結果命令

## 摘要

將指定文字的下下個符合結果加入選取範圍。

## 說明

新增與指定文字元合的下下個結果到選區。指定的文字是選取的文字；如果沒有選取文字，則是游標所在的單字。只有在啟用多重選取時，才能使用此命令。

## 執行方法

- 預設功能表: **搜尋** \> **新增下下個符合的結果**
- [全部命令](../tools/all_commands): **搜尋** \> **尋找/取代** \> **新增下下個符合的結果**
- 工具列: 無
- 狀態列: 無
- 預設捷徑: 無

## 外掛程式命令ID

```
EEID_ADD_NEXT2_OCCURRENCE (4605)
```

## 巨集

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4605);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4605
```
