# UnicodeSignature 屬性 (FileNewProp 物件)

指定是否在 UTF-8 或 UTF-16 的新檔案中加上 Unicode 簽名 (BOM)。與 [**新增檔案詳細資料** 對話方塊](../../dlg/properties/file/new_details/index) 中的 **加上 Unicode 簽名(BOM)** 核取方塊相對應。

### \[JavaScript\]

```javascript
b = object.UnicodeSignature;
object.UnicodeSignature = b;
```

### \[VBScript\]

```vbscript
b = object.UnicodeSignature
object.UnicodeSignature = b
```

## 範例

### \[JavaScript\]

以下範例會變更目前組態的這項設定，並儲存該組態。

```javascript
cfg = document.Config;
cfg.FileNew.UnicodeSignature = false;
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
