# Enabled Property (SpellProp Object)

Specifies whether the spelling is checked while you type. Corresponds to the **Check spelling** check box in the [**Spelling** page](../../dlg/properties/spell/index) of Configuration Properties.

### \[JavaScript\]

```javascript
b = object.Enabled;
object.Enabled = b;
```

### \[VBScript\]

```vbscript
b = object.Enabled
object.Enabled = b
```

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.Spell.Enabled = true;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 10.00 or later.
