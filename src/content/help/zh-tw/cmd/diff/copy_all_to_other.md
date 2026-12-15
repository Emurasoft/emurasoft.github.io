# 全部複製到另一窗格命令

## 摘要

將此文件中的全部變更複製到另一窗格的文件中。

## 說明

將此文檔中的全部變更複製到另一窗格的文檔中。複製後，比較會結束，並且此文檔會被關閉。

只有在兩個文檔於同一視窗中並排比較時，才能使用此命令。當另一個文檔為唯讀，或任一文檔處於快速檢視模式時，無法使用此命令。

## 運行方法

- 預設功能表: **比較** \> **全部複製到另一窗格**
- [所有命令](../tools/all_commands): **比較** \> **全部複製到另一窗格**
- 工具列: ![全部複製到另一窗格](../../images/copy_all_to_other.webp)
- 狀態列: 無
- 預設快速鍵: 無

## 外掛程式命令ID

```
EEID_COPY_ALL_TO_OTHER (23248)
```

## 巨集

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(23248);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 23248
```
