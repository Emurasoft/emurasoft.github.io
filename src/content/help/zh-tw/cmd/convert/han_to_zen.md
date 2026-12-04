# 全形命令

## 摘要

轉換半形字元為全形字元。

## 說明

轉換所有選取的半形字元為全形字元。全形字元通常被包括在東亞語言字型中。

## 運行方法

- 預設功能表: **轉換** \> **全形**
- [全部命令](../tools/all_commands): **轉換** \> **全形**
- 工具列: 無
- 狀態列: 無
- 預設捷徑: 無

## 外掛程式命令ID

```
EEID_HAN_TO_ZEN (4152)
```

## 巨集

### \[JavaScript\]

```javascript
document.selection.ChangeWidth(eeWidthFullWidth | eeWidthAllTypes);
```

### \[VBScript\]

```vbscript
document.selection.ChangeWidth eeWidthFullWidth Or eeWidthAllTypes
```
