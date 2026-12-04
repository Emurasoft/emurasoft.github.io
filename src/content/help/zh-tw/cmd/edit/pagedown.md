# 下一頁命令

## 摘要

移動游標到下一頁。

## 說明

把游標向下移一頁。游標會向下移半頁，如果在組態屬性對話方塊中的 [**捲動** 頁面](../../dlg/properties/scroll/index) 上的 **捲動半頁** 核取方塊被勾選。

## 運行方法

- 預設功能表: 無
- [全部命令](../tools/all_commands): **編輯** \> **垂直移動游標** \> **下一頁**
- 工具列: 無
- 狀態列: 無
- 預設鍵盤快速鍵: PAGE DOWN

## 外掛程式命令ID

```
EEID_PAGEDOWN (4163)
```

## 巨集

### \[JavaScript\]

```javascript
document.selection.PageDown(false,1);
```

### \[VBScript\]

```vbscript
document.selection.PageDown false,1
```
