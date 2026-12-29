# Hyperlink Property (SpellProp Object)

Specifies whether links are checked. Corresponds to the **Hyperlinks** check box in the [**Spelling** page](../../dlg/properties/spell/index) of Configuration Properties.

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

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.Spell.Hyperlink = false;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 10.00 or later.
