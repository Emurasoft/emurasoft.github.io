# 取消尋找亮顯命令

## 摘要

清除搜尋字串的亮顯。

## 說明

清除在目前的文檔中所有之前搜尋過的字串的亮顯。

## 運行方法

- 預設功能表: **搜尋** \> **取消亮顯搜尋結果**
- [全部命令](../tools/all_commands): **搜尋** \> **尋找/取代** \> **取消尋找醒目提示**
- 工具列:
![取消尋找亮顯](../../images/erasefindhilite.webp)
- 狀態列: 無
- 預設捷徑: ALT+F3

## 外掛程式命令ID

```
EEID_ERASE_FIND_HILITE (4206)
```

## 巨集

### \[JavaScript\]

```javascript
document.HighlightFind=false;
```

### \[VBScript\]

```vbscript
document.HighlightFind=false
```
