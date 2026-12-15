# 用基底為0的數字字元作為欄標題命令

## 摘要

使用基底為0的數字字元作為欄標題。

## 說明

使用基底為0的數字字元作為欄標題。這個命令等同於在 **自訂** 對話方塊的 [**CSV 選項** 頁面](../../dlg/customize/csv_options/index) 中清除 **用字母字元作為欄標題** 核取方塊，但設定 **用基底為0的數字字元作為欄標題** 核取方塊的狀態。這個命令只有在顯示欄標題時才能使用。

## 運行方法

- 預設功能表: **CSV** \> **欄標題類型** \> **0, 1, 2, ...**
- [全部命令](../tools/all_commands): **CSV** \> **欄標題類型** \> **0, 1, 2, ...**
- 工具列: ![標題快顯](../../images/heading.webp) \+ **欄標題類型** \> **0, 1, 2, ...**
- 狀態列: 無
- 預設捷徑: 無

## 外掛程式命令ID

```
EEID_HEADER_ZERO_BASE (3988)
```

## 巨集

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(3988);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 3988
```
