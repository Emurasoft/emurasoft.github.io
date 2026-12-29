# IgnoreColor 屬性 (PrintProp 物件)

指定是否在列印文字時不使用顏色和底線。與組態屬性中 [**列印** 頁面](../../dlg/properties/print/index) 上的 **忽略顏色和底線** 核取方塊相對應。

### \[JavaScript\]

```javascript
b = object.IgnoreColor;
object.IgnoreColor = b;
```

### \[VBScript\]

```vbscript
b = object.IgnoreColor
object.IgnoreColor = b
```

## 範例

### \[JavaScript\]

以下範例會變更目前組態的這項設定，並儲存該組態。

```javascript
cfg = document.Config;
cfg.Print.IgnoreColor = true;
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
