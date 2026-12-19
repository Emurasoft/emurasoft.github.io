# 用字母字元作為欄標題命令

## 摘要

使用字母字元作為欄標題。

## 說明

使用字母字元作為欄標題。這個命令等同於在 **自訂** 對話方塊的 [**CSV 選項** 頁面](../../dlg/customize/csv_options/index) 中設定 **用字母字元作為欄標題** 核取方塊的狀態。這個命令只有在顯示欄標題時才能使用。

## 執行方法

- 預設功能表: **CSV** \> **欄標題類型** \> **A, B, C, ...**
- [全部命令](../tools/all_commands): **CSV** \> **欄標題類型** \> **A, B, C, ...**
- 工具列: ![標題快顯](../../images/heading.webp) \+ **欄標題類型** \> **A, B, C, ...**
- 狀態列: 無
- 預設捷徑: 無

## 外掛程式命令ID

```
EEID_HEADER_ALPHA (3987)
```

## 巨集

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(3987);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 3987
```
