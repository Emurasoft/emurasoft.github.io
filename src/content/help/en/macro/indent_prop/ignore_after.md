# IgnoreAfter Property (IndentProp Object)

Specifies a regular expression. After a line that matches it, the indent does not change automatically. Corresponds to the **Ignore after (regular expression)** text box in the [**Tab/Indent** dialog box](../../dlg/properties/general/indent/index).

### \[JavaScript\]

```javascript
s = object.IgnoreAfter;
object.IgnoreAfter = s;
```

### \[VBScript\]

```vbscript
s = object.IgnoreAfter
object.IgnoreAfter = s
```

## Remarks

The string can be up to 511 characters.

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.Indent.IgnoreAfter = "^\\s*//";
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 9.00 or later.
