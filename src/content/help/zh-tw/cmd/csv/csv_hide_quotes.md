# 暫時隱藏引號命令

## 摘要

暫時顯示目前的 CSV 文件，不具引號或逸出字元。

## 說明

切換是否暫時以不具引號或逸出字元的方式顯示目前的 CSV 文件。

## 執行方法

- 預設功能表: **CSV** \> **暫時隱藏引號**
- [全部命令](../tools/all_commands): **CSV** \> **暫時隱藏引號**
- 工具列: ![暫時隱藏引號](../../images/csv_hide_quotes.webp)
- 狀態列: 無
- 預設快速鍵: 無

## 外掛程式命令ID

```
EEID_CSV_HIDE_QUOTES (4067)
```

## 巨集

### \[JavaScript\]

```javascript
document.HideQuotes = !document.HideQuotes;
```

### \[VBScript\]

```vbscript
document.HideQuotes = Not document.HideQuotes
```
