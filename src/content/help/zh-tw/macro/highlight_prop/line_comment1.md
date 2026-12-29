# LineComment1 屬性 (HighlightProp 物件)

指定第一個行註解字串，從該字串到行尾都是註解。與組態屬性中 [**醒目提示 (2)** 頁面](../../dlg/properties/highlight2/index) 上的 **註解** 群組方塊 \- **行註解** (1) 文字方塊相對應。

### \[JavaScript\]

```javascript
str = object.LineComment1;
object.LineComment1 = str;
```

### \[VBScript\]

```vbscript
str = object.LineComment1
object.LineComment1 = str
```

## 範例

### \[JavaScript\]

以下範例會變更目前組態的這項設定，並儲存該組態。

```javascript
cfg = document.Config;
cfg.Highlight.LineComment1 = "//";
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
