# 加入下一個符合結果命令

## 摘要

將指定文字的下一個符合結果加入選取範圍。

## 說明

新增與指定文字元合的下一個結果到選區。指定的文字是選取的文字；如果沒有選取文字，則是游標所在的單字。只有在啟用多重選取時，才能使用此命令。

## 執行方法

- 預設功能表: **搜尋** \> **加入下一個符合結果**
- [全部命令](../tools/all_commands): **搜尋** \> **尋找/取代** \> **加入下一個符合結果**
- 工具列: 無
- 狀態列: 無
- 預設捷徑: CTRL+R
- 預設捷徑 (Mac): ⌘R

## 外掛程式命令ID

```
EEID_ADD_NEXT_OCCURRENCE (4604)
```

## 巨集

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4604);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4604
```
