# IgnoreColor Property (PrintProp Object)

Specifies whether the text is printed without colors and underlines. Corresponds to the **Ignore colors and underlines** check box in the [**Print** page](../../dlg/properties/print/index) of Configuration Properties.

### \[JavaScript\]

```javascript
b = object.IgnoreColor;
object.IgnoreColor = b;
```

### \[VBScript\]

```vbscript
b = object.IgnoreColor
object.IgnoreColor = b
```

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.Print.IgnoreColor = true;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
