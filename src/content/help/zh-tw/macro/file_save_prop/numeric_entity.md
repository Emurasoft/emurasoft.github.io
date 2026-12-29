# NumericEntity 屬性 (FileSaveProp 物件)

指定是否將編碼中沒有的字元儲存為數字，例如 \&\#10070;。與 [**儲存詳細資料** 對話方塊](../../dlg/properties/file/save_details/index) 中的 **將 Unicode 儲存為 HTML/XML 字元參照** 核取方塊相對應。

### \[JavaScript\]

```javascript
b = object.NumericEntity;
object.NumericEntity = b;
```

### \[VBScript\]

```vbscript
b = object.NumericEntity
object.NumericEntity = b
```

## 範例

### \[JavaScript\]

以下範例會變更目前組態的這項設定，並儲存該組態。

```javascript
cfg = document.Config;
cfg.FileSave.NumericEntity = true;
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
