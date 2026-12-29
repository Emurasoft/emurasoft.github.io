# AutoCompleteBrackets 屬性 (HighlightProp 物件)

指定是否在輸入左括弧或左引號時，自動插入對應的右括弧或右引號。與組態屬性中 [**醒目提示 (2)** 頁面](../../dlg/properties/highlight2/index) 上的 **自動完成括弧/引號** 核取方塊相對應。

### \[JavaScript\]

```javascript
b = object.AutoCompleteBrackets;
object.AutoCompleteBrackets = b;
```

### \[VBScript\]

```vbscript
b = object.AutoCompleteBrackets
object.AutoCompleteBrackets = b
```

## 範例

### \[JavaScript\]

以下範例會變更目前組態的這項設定，並儲存該組態。

```javascript
cfg = document.Config;
cfg.Highlight.AutoCompleteBrackets = true;
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
