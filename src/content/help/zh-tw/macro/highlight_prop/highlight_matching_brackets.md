# HighlightMatchingBrackets 屬性 (HighlightProp 物件)

指定是否在游標位於括弧處時，醒目提示配對的括弧。與組態屬性中 [**醒目提示 (2)** 頁面](../../dlg/properties/highlight2/index) 上的 **醒目提示配對括弧** 核取方塊相對應。

### \[JavaScript\]

```javascript
b = object.HighlightMatchingBrackets;
object.HighlightMatchingBrackets = b;
```

### \[VBScript\]

```vbscript
b = object.HighlightMatchingBrackets
object.HighlightMatchingBrackets = b
```

## 範例

### \[JavaScript\]

以下範例會變更目前組態的這項設定，並儲存該組態。

```javascript
cfg = document.Config;
cfg.Highlight.HighlightMatchingBrackets = true;
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
