# CamelCase Property (SpellProp Object)

Specifies whether each part of a name such as "colorList" is checked as a word. Corresponds to the **Support camel case** check box in the [**Spelling** page](../../dlg/properties/spell/index) of Configuration Properties.

### \[JavaScript\]

```javascript
b = object.CamelCase;
object.CamelCase = b;
```

### \[VBScript\]

```vbscript
b = object.CamelCase
object.CamelCase = b
```

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.Spell.CamelCase = true;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 10.00 or later.
