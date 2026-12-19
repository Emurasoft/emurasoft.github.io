# 取代下一個命令

## 摘要

取代下一個符合項目，然後尋找下一個。

## 說明

用同樣的參數，以之前的取代字串取代之前搜尋過的字串的下一個符合結果，然後尋找下一個符合結果。搜尋不會繞回文件的開頭。唯讀文件無法使用此命令。

## 執行方法

- 預設功能表: 無
- [全部命令](../tools/all_commands): **搜尋** \> **尋找/取代** \> **取代下一個**
- 工具列: 無
- 狀態列: 無
- 預設捷徑: 無

## 外掛程式命令ID

```
EEID_REPLACE_NEXT (4447)
```

## 巨集

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4447);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4447
```
