# WrapIndent Property (IndentProp Object)

Specifies whether the wrapped part of a line starts at the indent of the line. Corresponds to the **Wrap indent** check box in the [**Tab/Indent** dialog box](../../dlg/properties/general/indent/index).

### \[JavaScript\]

```javascript
b = object.WrapIndent;
object.WrapIndent = b;
```

### \[VBScript\]

```vbscript
b = object.WrapIndent
object.WrapIndent = b
```

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.Indent.WrapIndent = true;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
