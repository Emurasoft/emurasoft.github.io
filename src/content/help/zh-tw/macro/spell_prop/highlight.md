# Highlight 屬性 (SpellProp 物件)

指定是否檢查醒目提示的單字。與組態屬性中 [**拼字檢查** 頁面](../../dlg/properties/spell/index) 上的 **醒目提示文字** 核取方塊相對應。

### \[JavaScript\]

```javascript
b = object.Highlight;
object.Highlight = b;
```

### \[VBScript\]

```vbscript
b = object.Highlight
object.Highlight = b
```

## 範例

### \[JavaScript\]

以下範例會變更目前組態的這項設定，並儲存該組態。

```javascript
cfg = document.Config;
cfg.Spell.Highlight = false;
cfg.Save();
```

## 版本

支援 EmEditor 10.00 或之後的版本。
