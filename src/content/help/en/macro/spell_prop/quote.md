# Quote Property (SpellProp Object)

Specifies whether quoted lines are checked. Corresponds to the **Quoted lines** check box in the [**Spelling** page](../../dlg/properties/spell/index) of Configuration Properties.

### \[JavaScript\]

```javascript
b = object.Quote;
object.Quote = b;
```

### \[VBScript\]

```vbscript
b = object.Quote
object.Quote = b
```

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.Spell.Quote = true;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 10.00 or later.
