# AutoIndent Property (IndentProp Object)

Specifies whether a new line starts with the same indent as the previous line. Corresponds to the **Enable auto indent** check box in the [**Tab/Indent** dialog box](../../dlg/properties/general/indent/index).

### \[JavaScript\]

```javascript
b = object.AutoIndent;
object.AutoIndent = b;
```

### \[VBScript\]

```vbscript
b = object.AutoIndent
object.AutoIndent = b
```

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.Indent.AutoIndent = true;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
