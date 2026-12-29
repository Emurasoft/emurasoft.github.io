# RegExp Property (IndentProp Object)

Specifies whether the [`Begin`](begin), [`End`](end), and [`EndOfStatement`](end_of_statement) properties are regular expressions. Corresponds to the **Use regular expressions** check box in the [**Tab/Indent** dialog box](../../dlg/properties/general/indent/index).

### \[JavaScript\]

```javascript
b = object.RegExp;
object.RegExp = b;
```

### \[VBScript\]

```vbscript
b = object.RegExp
object.RegExp = b
```

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.Indent.RegExp = false;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 9.00 or later.
