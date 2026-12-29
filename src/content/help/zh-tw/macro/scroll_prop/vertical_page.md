# VerticalPage 屬性 (ScrollProp 物件)

指定是否一律能從最後一行再向下捲動一頁。與組態屬性中 [**捲動** 頁面](../../dlg/properties/scroll/index) 上的 **總是允許1頁垂直捲動** 核取方塊相對應。

### \[JavaScript\]

```javascript
b = object.VerticalPage;
object.VerticalPage = b;
```

### \[VBScript\]

```vbscript
b = object.VerticalPage
object.VerticalPage = b
```

## 範例

### \[JavaScript\]

以下範例會變更目前組態的這項設定，並儲存該組態。

```javascript
cfg = document.Config;
cfg.Scroll.VerticalPage = true;
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
