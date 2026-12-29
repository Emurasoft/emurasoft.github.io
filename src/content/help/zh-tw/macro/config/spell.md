# Spell 屬性 (Config 物件)

檢索 [SpellProp 物件](../spell_prop/index)。

### \[JavaScript\]

```javascript
obj = object.Spell;
```

### \[VBScript\]

```vbscript
Set obj = object.Spell
```

## 範例

### \[JavaScript\]

以下範例只檢查註解中的拼字。

```javascript
cfg = document.Config;
cfg.Spell.Enabled = true;
cfg.Spell.Comment = true;
cfg.Spell.Rest = false;
cfg.Save();
```

## 版本

支援 EmEditor 10.00 或之後的版本。
