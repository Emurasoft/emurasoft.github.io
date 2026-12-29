# WrapPage 屬性 (PrintProp 物件)

指定是否在列印時依紙張的寬度換行。與組態屬性中 [**列印** 頁面](../../dlg/properties/print/index) 上的 **列印時按頁面換行** 核取方塊相對應。

### \[JavaScript\]

```javascript
b = object.WrapPage;
object.WrapPage = b;
```

### \[VBScript\]

```vbscript
b = object.WrapPage
object.WrapPage = b
```

## 範例

### \[JavaScript\]

以下範例會變更目前組態的這項設定，並儲存該組態。

```javascript
cfg = document.Config;
cfg.Print.WrapPage = true;
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
