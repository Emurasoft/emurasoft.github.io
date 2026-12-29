# Comment Property (SpellProp Object)

Specifies whether comments are checked. Corresponds to the **Comments** check box in the [**Spelling** page](../../dlg/properties/spell/index) of Configuration Properties.

### \[JavaScript\]

```javascript
b = object.Comment;
object.Comment = b;
```

### \[VBScript\]

```vbscript
b = object.Comment
object.Comment = b
```

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.Spell.Comment = true;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 10.00 or later.
