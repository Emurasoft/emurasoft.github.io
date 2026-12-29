# SearchColors 屬性 (DisplayProp 物件)

指定要以不同顏色醒目提示最近搜尋過的幾個字串。與組態屬性中的 [**顯示** 頁面](../../dlg/properties/display/index) 上的 **搜尋顏色** 文字方塊相對應。

### \[JavaScript\]

```javascript
n = object.SearchColors;
object.SearchColors = n;
```

### \[VBScript\]

```vbscript
n = object.SearchColors
object.SearchColors = n
```

## 備註

值可以是 0 到 30。如果值超出此範圍，會出現錯誤。設定此屬性也會變更 [SearchList](search_list) 集合中的項目數。

## 範例

### \[JavaScript\]

以下範例會變更目前組態的這項設定，並儲存該組態。

```javascript
cfg = document.Config;
cfg.Display.SearchColors = 8;
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
