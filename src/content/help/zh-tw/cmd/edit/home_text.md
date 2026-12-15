# 移至行首或文字開頭命令

## 摘要

移動游標到目前的行首個非空白字元位置。

## 說明

把游標移動到目前的行的起始位置處。這個命令會忽略目前的行行首的空格並把游標移動到第一個非空格字元的旁邊。如果游標已經在那裡，這個命令會把游標移動到行首。

## 運行方法

- 預設功能表: 無
- [全部命令](../tools/all_commands): **編輯** \> **水平移動游標** \> **移至行首或文字開頭**
- 工具列: 無
- 狀態列: 無
- 預設鍵盤快速鍵: HOME
- 預設鍵盤快速鍵 (Mac): Home

## 外掛程式命令ID

```
EEID_HOME_TEXT (4296)
```

## 巨集

### \[JavaScript\]

```javascript
document.selection.StartOfLine(false,eeLineView | eeLineHomeText);
```

### \[VBScript\]

```vbscript
document.selection.StartOfLine false,eeLineView Or eeLineHomeText
```
