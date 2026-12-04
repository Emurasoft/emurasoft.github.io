# 按字元換行命令

## 摘要

按設定的字元換行。

## 說明

在一個指定的字元長度 (位元數) 后換行。這個命令等同于從在 [**組態屬性**](../../dlg/properties/index) 對話方塊中 [**一般** 頁面](../../dlg/properties/general/index) 上的 **自動換行** 下拉清單方塊中選擇 **指定字元**。

## 運行方法

- 預設功能表: **檢視** \> **按字元換行**
- [全部命令](../tools/all_commands): **檢視** >
**按字元換行**
- 工具列: ![按字元換行](../../images/wrapbychar.webp)
- 狀態列: 無
- 預設捷徑: CTRL+2

## 外掛程式命令ID

```
EEID_WRAP_BY_CHAR (4209)
```

## 巨集

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4209);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4209
```
