# Kinsoku 屬性 (WrapProp 物件)

指定是否避免讓 [`KinsokuBegin`](kinsoku_begin) 和 [`KinsokuEnd`](kinsoku_end) 屬性的字元出現在行首和行尾。與組態屬性中 [**換行** 頁面](../../dlg/properties/wrap/index) 上的 **換行時遵守以下字元限制** 核取方塊相對應。

### \[JavaScript\]

```javascript
b = object.Kinsoku;
object.Kinsoku = b;
```

### \[VBScript\]

```vbscript
b = object.Kinsoku
object.Kinsoku = b
```

## 範例

### \[JavaScript\]

以下範例會變更目前組態的這項設定，並儲存該組態。

```javascript
cfg = document.Config;
cfg.Wrap.Kinsoku = true;
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
