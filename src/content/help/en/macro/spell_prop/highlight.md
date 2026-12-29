# Highlight Property (SpellProp Object)

Specifies whether highlighted words are checked. Corresponds to the **Highlighted text** check box in the [**Spelling** page](../../dlg/properties/spell/index) of Configuration Properties.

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

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.Spell.Highlight = false;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 10.00 or later.
