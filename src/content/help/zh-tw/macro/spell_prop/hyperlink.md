# Hyperlink 屬性 (SpellProp 物件)

指定是否檢查連結。與組態屬性中 [**拼字檢查** 頁面](../../dlg/properties/spell/index) 上的 **超連結** 核取方塊相對應。

### \[JavaScript\]

```javascript
b = object.Hyperlink;
object.Hyperlink = b;
```

### \[VBScript\]

```vbscript
b = object.Hyperlink
object.Hyperlink = b
```

## 範例

### \[JavaScript\]

以下範例會變更目前組態的這項設定，並儲存該組態。

```javascript
cfg = document.Config;
cfg.Spell.Hyperlink = false;
cfg.Save();
```

## 版本

支援 EmEditor 10.00 或之後的版本。
