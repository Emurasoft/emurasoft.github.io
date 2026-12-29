# InTag Property (SpellProp Object)

Specifies whether the text inside tags is checked. Corresponds to the **Tags** check box in the [**Spelling** page](../../dlg/properties/spell/index) of Configuration Properties.

### \[JavaScript\]

```javascript
b = object.InTag;
object.InTag = b;
```

### \[VBScript\]

```vbscript
b = object.InTag
object.InTag = b
```

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.Spell.InTag = false;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 10.00 or later.
