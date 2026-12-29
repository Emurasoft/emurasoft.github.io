# QuoteContinue 屬性 (HighlightProp 物件)

指定引號內的字串是否能延續到下一行。與組態屬性中 [**醒目提示 (2)** 頁面](../../dlg/properties/highlight2/index) 上的 **引號內的字串** 群組方塊 \- **延續到下一行** 核取方塊相對應。

### \[JavaScript\]

```javascript
b = object.QuoteContinue;
object.QuoteContinue = b;
```

### \[VBScript\]

```vbscript
b = object.QuoteContinue
object.QuoteContinue = b
```

## 範例

### \[JavaScript\]

以下範例會變更目前組態的這項設定，並儲存該組態。

```javascript
cfg = document.Config;
cfg.Highlight.QuoteContinue = false;
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
