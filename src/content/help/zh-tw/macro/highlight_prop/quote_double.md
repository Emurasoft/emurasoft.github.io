# QuoteDouble 屬性 (HighlightProp 物件)

指定是否醒目提示雙引號內的字串。與組態屬性中 [**醒目提示 (2)** 頁面](../../dlg/properties/highlight2/index) 上的 **引號內的字串** 群組方塊 \- **雙引號** \["..."\] 核取方塊相對應。

### \[JavaScript\]

```javascript
b = object.QuoteDouble;
object.QuoteDouble = b;
```

### \[VBScript\]

```vbscript
b = object.QuoteDouble
object.QuoteDouble = b
```

## 範例

### \[JavaScript\]

以下範例會變更目前組態的這項設定，並儲存該組態。

```javascript
cfg = document.Config;
cfg.Highlight.QuoteDouble = true;
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
