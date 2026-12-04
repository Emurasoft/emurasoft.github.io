# 延伸選取到行尾命令

## 摘要

將選區延伸到目前的行的行尾。

## 說明

把選區延伸到目前的行的行末。

## 運行方法

- 預設功能表: 無
- [全部命令](../tools/all_commands): **編輯** \> **延伸選取** \> **延伸選取到行尾**
- 工具列: 無
- 狀態列: 無
- 預設鍵盤快速鍵: SHIFT+END

## 外掛程式命令ID

```
EEID_SHIFT_END (4182)
```

## 巨集

## \[JavaScript\]

```javascript
document.selection.EndOfLine(true,eeLineView);
```

## \[VBScript\]

```vbscript
document.selection.EndOfLine(true,eeLineView);
```
