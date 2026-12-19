# 延伸選取到下一行命令

## 摘要

將選取範圍延伸到下一行。

## 說明

把選區向下延伸一行。如果沒有文字被選取，這個命令會從游標位置選取到下一行的相同位置。

## 執行方法

- 預設功能表: 無
- [全部命令](../tools/all_commands): **編輯** \> **延伸選取** \> **延伸選取到下一行**
- 工具列: 無
- 狀態列: 無
- 預設鍵盤快速鍵: SHIFT+向下鍵
- 預設鍵盤快速鍵 (Mac): ⇧↓

## 外掛程式命令ID

```
EEID_SHIFT_DOWN (4177)
```

## 巨集

### \[JavaScript\]

```javascript
document.selection.LineDown(true,1);
```

### \[VBScript\]

```vbscript
document.selection.LineDown true,1
```
