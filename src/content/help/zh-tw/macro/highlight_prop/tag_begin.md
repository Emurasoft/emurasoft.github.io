# TagBegin 屬性 (HighlightProp 物件)

指定標籤開頭的字元。與組態屬性中 [**醒目提示 (1)** 頁面](../../dlg/properties/highlight1/index) 上的 **起始標籤** 文字方塊相對應。

### \[JavaScript\]

```javascript
str = object.TagBegin;
object.TagBegin = str;
```

### \[VBScript\]

```vbscript
str = object.TagBegin
object.TagBegin = str
```

## 備註

只會使用字串的第一個字元。

## 範例

### \[JavaScript\]

以下範例會變更目前組態的這項設定，並儲存該組態。

```javascript
cfg = document.Config;
cfg.Highlight.TagBegin = "<";
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
