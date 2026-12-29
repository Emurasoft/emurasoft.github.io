# DetectUnicodeSignature 屬性 (FileProp 物件)

指定是否使用檔案的 Unicode 簽名 (BOM) 來選擇編碼。與組態屬性中 [**檔案** 頁面](../../dlg/properties/file/index) 上的 **偵測 Unicode 簽名(BOM)** 核取方塊相對應。

### \[JavaScript\]

```javascript
b = object.DetectUnicodeSignature;
object.DetectUnicodeSignature = b;
```

### \[VBScript\]

```vbscript
b = object.DetectUnicodeSignature
object.DetectUnicodeSignature = b
```

## 範例

### \[JavaScript\]

以下範例會變更目前組態的這項設定，並儲存該組態。

```javascript
cfg = document.Config;
cfg.File.DetectUnicodeSignature = true;
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
