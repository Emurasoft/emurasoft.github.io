# SameFontPrint Property (FontProp Object)

Specifies whether the font on the screen is also used for printing. Corresponds to the **Use display font as printer font** check box in the [**Customize Font** dialog box](../../dlg/properties/font/index).

### \[JavaScript\]

```javascript
b = object.SameFontPrint;
object.SameFontPrint = b;
```

### \[VBScript\]

```vbscript
b = object.SameFontPrint
object.SameFontPrint = b
```

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.Font.SameFontPrint = true;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
