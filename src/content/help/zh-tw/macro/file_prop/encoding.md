# Encoding 屬性 (FileProp 物件)

指定開啟檔案時的編碼。EmEditor 會在未偵測到其他編碼時使用此編碼。與組態屬性中 [**檔案** 頁面](../../dlg/properties/file/index) 上的 **檔案開啟時的編碼** 下拉清單方塊相對應。

### \[JavaScript\]

```javascript
n = object.Encoding;
object.Encoding = n;
```

### \[VBScript\]

```vbscript
n = object.Encoding
object.Encoding = n
```

## 參數

`n`

從 [編碼常數](../const/const_encoding) 中選擇或指定任何用於 Windows 操作系統的代碼頁。如果該編碼無法使用，會出現錯誤。

## 範例

### \[JavaScript\]

以下範例會變更目前組態的這項設定，並儲存該組態。

```javascript
cfg = document.Config;
cfg.File.Encoding = eeEncodingUTF8;
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
