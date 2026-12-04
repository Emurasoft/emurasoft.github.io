# 向右延伸選取文字命令

## 摘要

往右邊延伸選取一個文字。

## 說明

把選區往右延伸一個單字。如果單字后有空格，這個命令會把選區延伸到下一個單字的開頭處。

## 運行方法

- 預設功能表: 無
- [全部命令](../tools/all_commands): **編輯** \> **延伸選取** \> **向右延伸選取文字**
- 工具列: 無
- 狀態列: 無
- 預設鍵盤快速鍵: CTRL+SHIFT+向右鍵

## 外掛程式命令ID

```
EEID_SHIFT_RIGHT_WORD (4174)
```

## 巨集

### \[JavaScript\]

```javascript
document.selection.WordRight(true,1);
```

### \[VBScript\]

```vbscript
document.selection.WordRight true,1
```
