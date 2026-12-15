# 在 CSV 中刪除內嵌換行字元命令

## 摘要

在 CSV 文件中刪除內嵌換行字元。

## 說明

在 CSV 文件中刪除內嵌換行字元。如果已在 **自訂** 對話方塊的 [**CSV 格式** 頁面](../../dlg/customize/csv/index) 中為該 CSV 格式勾選 **使用逸出字元** 核取方塊，就無法使用這個命令。

如果在功能表中選取此命令時按住 Shift 鍵，將對群組中的所有文件執行此命令。按住 Shift 鍵時，功能表中的命令名稱後會顯示「(群組中的所有文件)」。

## 運行方法

- 預設功能表: **CSV** \> **進階** \> **刪除內嵌換行字元**
- [全部命令](../tools/all_commands): **CSV** \> **進階** \> **刪除內嵌換行字元**
- 工具列: ![CSV 轉換器工具列按鈕](../../images/convert_to.webp) \+ **刪除內嵌換行字元**
- 狀態列: 無
- 預設快速鍵: 無

## 外掛程式命令 ID

```
EEID_REMOVE_EMBEDDED_NL (3922)
```

## 巨集

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(3922);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 3922
```
