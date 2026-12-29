# Rest Property (SpellProp Object)

Specifies whether all other text is checked. Corresponds to the **Unspecified text** check box in the [**Spelling** page](../../dlg/properties/spell/index) of Configuration Properties.

### \[JavaScript\]

```javascript
b = object.Rest;
object.Rest = b;
```

### \[VBScript\]

```vbscript
b = object.Rest
object.Rest = b
```

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.Spell.Rest = true;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 10.00 or later.
