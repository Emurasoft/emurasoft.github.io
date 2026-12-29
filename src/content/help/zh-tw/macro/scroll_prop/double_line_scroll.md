# DoubleLineScroll 屬性 (ScrollProp 物件)

指定視窗是否每次捲動兩行。與組態屬性中 [**捲動** 頁面](../../dlg/properties/scroll/index) 上的 **每次捲動兩行** 核取方塊相對應。

### \[JavaScript\]

```javascript
b = object.DoubleLineScroll;
object.DoubleLineScroll = b;
```

### \[VBScript\]

```vbscript
b = object.DoubleLineScroll
object.DoubleLineScroll = b
```

## 範例

### \[JavaScript\]

以下範例會變更目前組態的這項設定，並儲存該組態。

```javascript
cfg = document.Config;
cfg.Scroll.DoubleLineScroll = true;
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
