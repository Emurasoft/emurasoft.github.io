# 延伸選取到上一行命令

## 摘要

將選區延伸到上一行。

## 說明

把選區向上延伸一行。如果沒有文字被選取，這個命令會直接選擇游標所在位置上面的一行。

## 運行方法

- 預設功能表: 無
- [全部命令](../tools/all_commands): **編輯** \> **延伸選取** \> **延伸選取到上一行**
- 工具列: 無
- 狀態列: 無
- 預設鍵盤快速鍵: Shift+向上鍵

## 外掛程式命令ID

```
EEID_SHIFT_UP (4176)
```

## 巨集

### \[JavaScript\]

```javascript
document.selection.LineUp(true,1);
```

### \[VBScript\]

```vbscript
document.selection.LineUp true,1
```
