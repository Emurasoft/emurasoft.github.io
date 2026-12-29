# DoubleClickOnly 屬性 (LinkProp 物件)

指定是否不讓按一下的動作開啟連結和其他主動字串。與組態屬性中 [**連結** 頁面](../../dlg/properties/link/index) 上的 **僅允許按兩下** 核取方塊相對應。

### \[JavaScript\]

```javascript
b = object.DoubleClickOnly;
object.DoubleClickOnly = b;
```

### \[VBScript\]

```vbscript
b = object.DoubleClickOnly
object.DoubleClickOnly = b
```

## 範例

### \[JavaScript\]

以下範例會變更目前組態的這項設定，並儲存該組態。

```javascript
cfg = document.Config;
cfg.Link.DoubleClickOnly = true;
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
