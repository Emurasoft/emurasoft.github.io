# SingleQuotes Property (SpellProp Object)

Specifies whether strings in single quotation marks are checked. Corresponds to the **Strings enclosed in single quotation marks** check box in the [**Spelling** page](../../dlg/properties/spell/index) of Configuration Properties.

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

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.Spell.SingleQuotes = true;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 10.00 or later.
