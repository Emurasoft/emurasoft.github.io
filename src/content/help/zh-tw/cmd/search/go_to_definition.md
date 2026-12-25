# 移至定義命令 {{win}}

## 摘要

移至符號定義。

## 說明

開啟定義游標處符號的檔案，並將游標移至定義處。定義是透過語言伺服器通訊協定尋找的。

只有在目前組態屬性的 [**語言伺服器** 頁面](../../dlg/properties/language_server/index) 中啟用了支援此功能的語言伺服器時，此命令才能使用。

## 執行方法

- 預設功能表: **搜尋** \> **移至定義**
- [所有命令](../tools/all_commands): **搜尋** \> **移至定義**
- 工具列: 無
- 狀態列: 無
- 預設快速鍵: 無

## 外掛程式命令 ID

```
EEID_GO_TO_DEFINITION (23242)
```

## 巨集

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(23242);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 23242
```
