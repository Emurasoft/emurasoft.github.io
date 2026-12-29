# QuoteMarks 屬性 (DisplayProp 物件)

指定引用行開頭的字元，例如電子郵件中的 >。與組態屬性中的 [**顯示** 頁面](../../dlg/properties/display/index) 上的 **引用標記** 文字方塊相對應。

### \[JavaScript\]

```javascript
s = object.QuoteMarks;
object.QuoteMarks = s;
```

### \[VBScript\]

```vbscript
s = object.QuoteMarks
object.QuoteMarks = s
```

## 備註

字串最多可以有 39 個字元。

## 範例

### \[JavaScript\]

以下範例會變更目前組態的這項設定，並儲存該組態。

```javascript
cfg = document.Config;
cfg.Display.QuoteMarks = ">|";
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
