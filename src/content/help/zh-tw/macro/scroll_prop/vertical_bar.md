# VerticalBar 屬性 (ScrollProp 物件)

指定何時顯示垂直捲軸。與組態屬性中 [**捲動** 頁面](../../dlg/properties/scroll/index) 上的 **垂直捲軸** 下拉清單方塊相對應。

### \[JavaScript\]

```javascript
n = object.VerticalBar;
object.VerticalBar = n;
```

### \[VBScript\]

```vbscript
n = object.VerticalBar
object.VerticalBar = n
```

## 備註

值為下列值之一。

|     |     |
| --- | --- |
| 0 | 不顯示垂直捲軸。 |
| 1 | 僅在需要時顯示垂直捲軸。 |
| 2 | 總是顯示垂直捲軸。 |

## 範例

### \[JavaScript\]

以下範例會變更目前組態的這項設定，並儲存該組態。

```javascript
cfg = document.Config;
cfg.Scroll.VerticalBar = 1;
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
