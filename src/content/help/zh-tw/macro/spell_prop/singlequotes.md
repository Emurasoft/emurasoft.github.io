# SingleQuotes 屬性 (SpellProp 物件)

指定是否檢查單引號內的字串。與組態屬性中 [**拼字檢查** 頁面](../../dlg/properties/spell/index) 上的 **單引號中的字串** 核取方塊相對應。

### \[JavaScript\]

```javascript
b = object.SingleQuotes;
object.SingleQuotes = b;
```

### \[VBScript\]

```vbscript
b = object.SingleQuotes
object.SingleQuotes = b
```

## 範例

### \[JavaScript\]

以下範例會變更目前組態的這項設定，並儲存該組態。

```javascript
cfg = document.Config;
cfg.Spell.SingleQuotes = true;
cfg.Save();
```

## 版本

支援 EmEditor 10.00 或之後的版本。
