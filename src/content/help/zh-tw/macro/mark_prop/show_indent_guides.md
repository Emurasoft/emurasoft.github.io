# ShowIndentGuides 屬性 (MarkProp 物件)

指定是否以垂直線顯示縮排。與組態屬性中 [**段落標記** 頁面](../../dlg/properties/marks/index) 上的 **顯示縮排輔助線** 核取方塊相對應。

### \[JavaScript\]

```javascript
b = object.ShowIndentGuides;
object.ShowIndentGuides = b;
```

### \[VBScript\]

```vbscript
b = object.ShowIndentGuides
object.ShowIndentGuides = b
```

## 範例

### \[JavaScript\]

以下範例會變更目前組態的這項設定，並儲存該組態。

```javascript
cfg = document.Config;
cfg.Mark.ShowIndentGuides = true;
cfg.Save();
```

## 版本

支援 EmEditor 8.00 或之後的版本。
