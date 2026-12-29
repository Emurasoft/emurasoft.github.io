# HorizontalPage 屬性 (ScrollProp 物件)

指定是否一律能向右捲動一頁，即使每一行都很短。與組態屬性中 [**捲動** 頁面](../../dlg/properties/scroll/index) 上的 **總是允許1頁水平捲動** 核取方塊相對應。

### \[JavaScript\]

```javascript
b = object.HorizontalPage;
object.HorizontalPage = b;
```

### \[VBScript\]

```vbscript
b = object.HorizontalPage
object.HorizontalPage = b
```

## 範例

### \[JavaScript\]

以下範例會變更目前組態的這項設定，並儲存該組態。

```javascript
cfg = document.Config;
cfg.Scroll.HorizontalPage = true;
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
