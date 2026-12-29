# DrawSeparatingLines Property (PrintProp Object)

Specifies whether lines separate the header and the footer from the text. Corresponds to the **Draw separating lines** check box in the [**Print** page](../../dlg/properties/print/index) of Configuration Properties.

### \[JavaScript\]

```javascript
b = object.DrawSeparatingLines;
object.DrawSeparatingLines = b;
```

### \[VBScript\]

```vbscript
b = object.DrawSeparatingLines
object.DrawSeparatingLines = b
```

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.Print.DrawSeparatingLines = true;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
