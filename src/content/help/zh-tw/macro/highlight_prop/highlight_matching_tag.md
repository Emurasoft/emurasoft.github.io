# HighlightMatchingTag 屬性 (HighlightProp 物件)

指定是否在游標位於 XML 或 XHTML 文件的標籤內時，醒目提示配對的標籤。與組態屬性中 [**醒目提示 (2)** 頁面](../../dlg/properties/highlight2/index) 上的 **醒目提示配對標籤** 核取方塊相對應。

### \[JavaScript\]

```javascript
b = object.HighlightMatchingTag;
object.HighlightMatchingTag = b;
```

### \[VBScript\]

```vbscript
b = object.HighlightMatchingTag
object.HighlightMatchingTag = b
```

## 範例

### \[JavaScript\]

以下範例會變更目前組態的這項設定，並儲存該組態。

```javascript
cfg = document.Config;
cfg.Highlight.HighlightMatchingTag = true;
cfg.Save();
```

## 版本

支援 EmEditor 13.0.4 或之後的版本。
