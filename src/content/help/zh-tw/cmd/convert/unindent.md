# 減少行縮排命令

## 摘要

減少選定區域中的行縮排。

## 說明

在選定區域內通過刪除每行開頭的一個 Tab 字元，或最多相當於 Tab 寬度的空格，來減少行縮排。如果沒有選取範圍，這個命令會減少目前的行的縮排。這個命令在 CSV 儲存格選擇模式下無法使用。如果多行被選取了，這個命令等同於 [**左移Tab鍵或減少行縮排** 命令](../edit/shift_tab)。

## 運行方法

- 預設功能表: **轉換** \> **減少行縮排**
- [全部命令](../tools/all_commands): **轉換** \> **減少行縮排**
- 工具列: ![減少行縮排](../../images/unindent.webp)
- 狀態列: 無
- 預設捷徑: SHIFT + TAB
- 預設捷徑 (Mac): ⌘[

## 外掛程式命令ID

```
EEID_UNINDENT (4359)
```

## 巨集

### \[JavaScript\]

```javascript
document.selection.UnIndent();
```

### \[VBScript\]

```vbscript
document.selection.UnIndent
```
