# 大寫命令

## 摘要

轉換選定文字為大寫字母。

## 說明

把選定文字全部轉換為大寫字元。例如，a 會變成 A, ä 會變成 Ä，還有 λ 會變成 Λ.

如果沒有選取範圍，EmEditor 會詢問是否要選取整個文件。

## 運行方法

- 預設功能表: **轉換** \> **大寫**
- [全部命令](../tools/all_commands): **轉換** \> **大寫**
- 工具列: ![大寫](../../images/make_upper.webp)
- 狀態列: 無
- 預設捷徑: CTRL+SHIFT+U
- 預設捷徑 (Mac): ⇧⌘U

## 外掛程式命令ID

```
EEID_MAKE_UPPER (4149)
```

## 巨集

### \[JavaScript\]

```javascript
document.selection.ChangeCase(eeCaseUpperCase);
```

### \[VBScript\]

```vbscript
document.selection.ChangeCase eeCaseUpperCase
```
