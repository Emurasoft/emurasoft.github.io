# DoubleQuotes Property (SpellProp Object)

Specifies whether strings in double quotation marks are checked. Corresponds to the **Strings enclosed in double quotation marks** check box in the [**Spelling** page](../../dlg/properties/spell/index) of Configuration Properties.

### \[JavaScript\]

```javascript
b = object.DoubleQuotes;
object.DoubleQuotes = b;
```

### \[VBScript\]

```vbscript
b = object.DoubleQuotes
object.DoubleQuotes = b
```

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.Spell.DoubleQuotes = true;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 10.00 or later.
