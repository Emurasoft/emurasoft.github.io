# 欄標題命令

## 摘要

顯示或隱藏欄標題。

## 說明

在所有 CSV 文件中顯示或隱藏欄標題。這個命令會勾選或清除 **自訂** 對話方塊的 [**CSV 選項** 頁面](../../dlg/customize/csv_options/index) 中的 **顯示欄標題** 核取方塊。勾選此核取方塊時，選擇任一 CSV 格式後 EmEditor 都會顯示欄標題。這個命令只能在 CSV、TSV 或 DSV 模式下使用。

## 執行方法

- 預設功能表: **CSV** \> **欄標題**
- [全部命令](../tools/all_commands): **CSV** \> **欄標題**
- 工具列: ![標題快顯](../../images/heading.webp) \+ **欄標題**
- 狀態列: 無
- 預設捷徑: 無

## 外掛程式命令ID

```
EEID_HEADER_TOGGLE (3985)
```

## 巨集

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(3985);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 3985
```
