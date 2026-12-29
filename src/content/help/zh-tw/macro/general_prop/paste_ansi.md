# PasteAnsi 屬性 (GeneralProp 物件)

指定是否一律以系統預設編碼貼上文字，而不使用 Unicode。與組態屬性中 [**一般** 頁面](../../dlg/properties/general/index) 上的 **一律以系統預設編碼貼上** 核取方塊相對應。

### \[JavaScript\]

```javascript
b = object.PasteAnsi;
object.PasteAnsi = b;
```

### \[VBScript\]

```vbscript
b = object.PasteAnsi
object.PasteAnsi = b
```

## 範例

### \[JavaScript\]

以下範例會變更目前組態的這項設定，並儲存該組態。

```javascript
cfg = document.Config;
cfg.General.PasteAnsi = false;
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
