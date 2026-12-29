# Script Property (SpellProp Object)

Specifies whether scripts are checked. Corresponds to the **Script** check box in the [**Spelling** page](../../dlg/properties/spell/index) of Configuration Properties.

### \[JavaScript\]

```javascript
b = object.Script;
object.Script = b;
```

### \[VBScript\]

```vbscript
b = object.Script
object.Script = b
```

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.Spell.Script = false;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 10.00 or later.
