# Spell Property (Config Object)

Retrieves the [SpellProp object](../spell_prop/index).

### \[JavaScript\]

```javascript
obj = object.Spell;
```

### \[VBScript\]

```vbscript
Set obj = object.Spell
```

## Examples

### \[JavaScript\]

The following example checks the spelling only in comments.

```javascript
cfg = document.Config;
cfg.Spell.Enabled = true;
cfg.Spell.Comment = true;
cfg.Spell.Rest = false;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 10.00 or later.
