# 儲存為 UTF-16BE 命令

## 摘要

使用 Unicode UTF-16BE 編碼儲存目前的檔案。

## 說明

用 Unicode(UTF-16BE) 編碼儲存目前的檔案，除非文檔未命名。如果文檔還未被命名，會出現一個 **另存新檔** 對話方塊，讓您輸入一個檔案名來儲存檔案。

是否加入 Unicode 簽名 (BOM)，取決於組態屬性的 [**儲存詳細** 對話方塊](../../dlg/properties/file/save_details/index) 中的 **添加一個 Unicode 簽名(BOM)** 選項。若要明確選擇，請使用 **帶簽名** 或 **不帶簽名** 命令。

## 運行方法

- 預設功能表: 無
- [全部命令](../tools/all_commands): **檔案** \> **儲存** \> **用指定編碼儲存** \> **儲存為UTF-16BE**
- 工具列: 無
- 狀態列: 無
- 預設捷徑: 無

## 外掛程式命令ID

```
EEID_FILE_SAVE_UNICODE_BIGENDIAN (4260)
```

## 巨集

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4260);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4260
```
