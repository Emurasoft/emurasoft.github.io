# UsePrinterFont Property (FontProp Object)

Specifies whether the lists of fonts include the fonts of the default printer. Corresponds to the **Include default printer fonts in the lists below** check box in the [**Customize Font** dialog box](../../dlg/properties/font/index).

### \[JavaScript\]

```javascript
b = object.UsePrinterFont;
object.UsePrinterFont = b;
```

### \[VBScript\]

```vbscript
b = object.UsePrinterFont
object.UsePrinterFont = b
```

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.Font.UsePrinterFont = true;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
