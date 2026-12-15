# 自動添加分隔符號命令

## 摘要

自動檢測並添加分隔符號當在標準模式下準備轉換為固定欄寬模式時。

## 說明

自動偵測並添加分隔符號當在標準模式下準備轉換為固定欄寬模式時。

如果在功能表中選取此命令時按住 Shift 鍵，將對群組中的所有文件執行此命令。按住 Shift 鍵時，功能表中的命令名稱後會顯示「(群組中的所有文件)」。

## 運行方法

- 預設功能表: 無
- [全部命令](../tools/all_commands): **CSV** \> **分隔符號** \> **自動添加分隔符號**
- 工具列: ![欄/分隔符號工具列按鈕](../../images/columns_separators.webp) \+ 自動添加分隔符號
- 狀態列: 無
- 預設快速鍵: 無

## 外掛程式命令 ID

```
EEID_AUTO_ADD_SEPARATORS (3885)
```

## 巨集

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(3885);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 3885
```
