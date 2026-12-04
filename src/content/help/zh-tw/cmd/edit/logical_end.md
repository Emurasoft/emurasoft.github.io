# 移至邏輯行行末命令

## 摘要

移動游標到目前的邏輯行的行末。

## 說明

移動游標到目前的邏輯行的行末。

## 運行方法

- 預設功能表: 無
- [全部命令](../tools/all_commands): **編輯** \> **水平移動游標** \> **移至邏輯行行尾**
- 工具列: 無
- 狀態列: 無
- 預設鍵盤快速鍵: ALT+END

## 外掛程式命令ID

```
EEID_LOGICAL_END (4167)
```

## 巨集

## \[JavaScript\]

```javascript
document.selection.EndOfLine(false,eeLineLogical);
```

## \[VBScript\]

```vbscript
document.selection.EndOfLine false,eeLineLogical
```
