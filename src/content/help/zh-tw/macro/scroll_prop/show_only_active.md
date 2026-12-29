# ShowOnlyActive 屬性 (ScrollProp 物件)

指定是否只在分割視窗的現用窗格中顯示捲軸。與組態屬性中 [**捲動** 頁面](../../dlg/properties/scroll/index) 上的 **只在現用窗格中顯示捲軸** 核取方塊相對應。

### \[JavaScript\]

```javascript
b = object.ShowOnlyActive;
object.ShowOnlyActive = b;
```

### \[VBScript\]

```vbscript
b = object.ShowOnlyActive
object.ShowOnlyActive = b
```

## 範例

### \[JavaScript\]

以下範例會變更目前組態的這項設定，並儲存該組態。

```javascript
cfg = document.Config;
cfg.Scroll.ShowOnlyActive = true;
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
