# 增加行縮排命令

## 摘要

增加選定區域中的行縮排。

## 說明

在選定區域內每行的開頭插入一個 Tab 字元；如果已在 [**Tab/縮排** 對話方塊](../../dlg/properties/general/indent/index) 中勾選 **用空格取代Tab鍵** 核取方塊，則插入空格。如果沒有選取範圍，這個命令會增加目前的行的縮排。這個命令在 CSV 儲存格選擇模式下無法使用。如果多行被選擇了，這個命令等同於 [**Tab鍵或增加行縮排** 命令](../edit/tab)。

## 運行方法

- 預設功能表: **轉換** \> **增加行縮排**
- [全部命令](../tools/all_commands): **轉換** \> **增加行縮排**
- 工具列: ![增加行縮排](../../images/indent.webp)
- 狀態列: 無
- 預設捷徑: 無
- 預設捷徑 (Mac): ⌘]

## 外掛程式命令ID

```
EEID_INDENT (4358)
```

## 巨集

### \[JavaScript\]

```javascript
document.selection.Indent();
```

### \[VBScript\]

```vbscript
document.selection.Indent
```
