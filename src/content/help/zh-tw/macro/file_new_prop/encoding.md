# Encoding 屬性 (FileNewProp 物件)

指定新檔案的編碼。與 [**新增檔案詳細資料** 對話方塊](../../dlg/properties/file/new_details/index) 中的 **編碼** 下拉清單方塊相對應。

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
cfg.FileNew.Encoding = eeEncodingUTF8;
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
