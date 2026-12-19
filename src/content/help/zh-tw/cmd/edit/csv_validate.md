# 語法檢查命令

## 摘要

檢查目前的文件的語法並顯示結果。

## 說明

檢查目前的文件的語法，並在語法檢查器中顯示結果。只有在屬性對話方塊的 [**語法檢查** 頁面](../../dlg/properties/validation/index) 上勾選 **啟用語法檢查** 核取方塊時，才可使用此命令。如果文件類型是 CSV，文件必須處於 CSV 模式。

## 執行方法

- 預設功能表: 無
- [全部命令](../tools/all_commands): **編輯** \> **語法檢查**
- 工具列: ![語法檢查](../../images/csv_validate.webp)
- 狀態列: 無
- 預設捷徑: 無

## 外掛程式命令 ID

```
EEID_CSV_VALIDATE (3990)
```

## 巨集

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(3990);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 3990
```
