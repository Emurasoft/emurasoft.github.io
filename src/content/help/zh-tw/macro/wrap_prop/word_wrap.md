# WordWrap 屬性 (WrapProp 物件)

指定是否在單字之間換行，以免拆開單字。與組態屬性中 [**換行** 頁面](../../dlg/properties/wrap/index) 上的 **自動換行** 核取方塊相對應。

### \[JavaScript\]

```javascript
b = object.WordWrap;
object.WordWrap = b;
```

### \[VBScript\]

```vbscript
b = object.WordWrap
object.WordWrap = b
```

## 範例

### \[JavaScript\]

以下範例會變更目前組態的這項設定，並儲存該組態。

```javascript
cfg = document.Config;
cfg.Wrap.WordWrap = true;
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
