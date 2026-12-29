# HighlightCharRef 屬性 (HighlightProp 物件)

指定是否將 HTML 字元參考（例如 \&copy;）視為主動字串。與組態屬性中 [**連結** 頁面](../../dlg/properties/link/index) 上 **主動字串** 清單方塊的 **HTML 字元參考** 項目相對應。此屬性不影響通用字元名稱 (UCN)。

### \[JavaScript\]

```javascript
b = object.HighlightCharRef;
object.HighlightCharRef = b;
```

### \[VBScript\]

```vbscript
b = object.HighlightCharRef
object.HighlightCharRef = b
```

## 範例

### \[JavaScript\]

以下範例會變更目前組態的這項設定，並儲存該組態。

```javascript
cfg = document.Config;
cfg.Highlight.HighlightCharRef = true;
cfg.Save();
```

## 版本

支援 EmEditor 11.00 或之後的版本。
