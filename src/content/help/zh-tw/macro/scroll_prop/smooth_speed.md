# SmoothSpeed 屬性 (ScrollProp 物件)

指定平滑捲動的速度。與組態屬性中 [**捲動** 頁面](../../dlg/properties/scroll/index) 上的 **速度** 滑桿 相對應。

### \[JavaScript\]

```javascript
n = object.SmoothSpeed;
object.SmoothSpeed = n;
```

### \[VBScript\]

```vbscript
n = object.SmoothSpeed
object.SmoothSpeed = n
```

## 備註

值可以是 1 到 9。如果值超出此範圍，會出現錯誤。

## 範例

### \[JavaScript\]

以下範例會變更目前組態的這項設定，並儲存該組態。

```javascript
cfg = document.Config;
cfg.Scroll.SmoothSpeed = 5;
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
