# FastCursorMove 屬性 (ScrollProp 物件)

指定按住方向鍵時，游標是否每次移動兩個字元或兩行。與組態屬性中 [**捲動** 頁面](../../dlg/properties/scroll/index) 上的 **加快移動游標** 核取方塊相對應。

### \[JavaScript\]

```javascript
b = object.FastCursorMove;
object.FastCursorMove = b;
```

### \[VBScript\]

```vbscript
b = object.FastCursorMove
object.FastCursorMove = b
```

## 範例

### \[JavaScript\]

以下範例會變更目前組態的這項設定，並儲存該組態。

```javascript
cfg = document.Config;
cfg.Scroll.FastCursorMove = true;
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
