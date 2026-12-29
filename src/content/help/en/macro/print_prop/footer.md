# Footer Property (PrintProp Object)

Specifies the text at the bottom of each printed page. Corresponds to the **Footer** text box in the [**Print** page](../../dlg/properties/print/index) of Configuration Properties.

### \[JavaScript\]

```javascript
s = object.Footer;
object.Footer = s;
```

### \[VBScript\]

```vbscript
s = object.Footer
object.Footer = s
```

## Remarks

The string can be up to 115 characters.

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.Print.Footer = "&cPage &p of &a";
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
