# HorizontalGrid 屬性 (ScrollProp 物件)

指定是否在每一行的下方顯示水平線。與組態屬性中 [**捲動** 頁面](../../dlg/properties/scroll/index) 上的 **水平格線** 核取方塊相對應。

### \[JavaScript\]

```javascript
b = object.HorizontalGrid;
object.HorizontalGrid = b;
```

### \[VBScript\]

```vbscript
b = object.HorizontalGrid
object.HorizontalGrid = b
```

## 範例

### \[JavaScript\]

以下範例會變更目前組態的這項設定，並儲存該組態。

```javascript
cfg = document.Config;
cfg.Scroll.HorizontalGrid = true;
cfg.Save();
```

## 版本

支援 EmEditor 10.00 或之後的版本。
