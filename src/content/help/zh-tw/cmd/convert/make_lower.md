# 小寫命令

## 摘要

轉換選定文字為小寫字母。

## 說明

把選定文字全部轉換為小寫字元。例如，A 會變成 a, Ä
會變成 ä，還有 Λ 會變成 λ.

如果沒有選取範圍，EmEditor 會詢問是否要選取整個文件。

## 運行方法

- 預設功能表: **轉換** \> **小寫**
- [全部命令](../tools/all_commands): **轉換** \> **小寫**
- 工具列: ![小寫](../../images/make_lower.webp)
- 狀態列: 無
- 預設捷徑: CTRL+U
- 預設捷徑 (Mac): ⌘U

## 外掛程式命令ID

```
EEID_MAKE_LOWER (4150)
```

## 巨集

### \[JavaScript\]

```javascript
document.selection.ChangeCase(eeCaseLowerCase);
```

### \[VBScript\]

```vbscript
document.selection.ChangeCase eeCaseLowerCase
```
