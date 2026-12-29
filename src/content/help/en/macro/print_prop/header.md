# Header Property (PrintProp Object)

Specifies the text at the top of each printed page. Corresponds to the **Header** text box in the [**Print** page](../../dlg/properties/print/index) of Configuration Properties.

### \[JavaScript\]

```javascript
s = object.Header;
object.Header = s;
```

### \[VBScript\]

```vbscript
s = object.Header
object.Header = s
```

## Remarks

The string can be up to 115 characters.

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.Print.Header = "&n&r&d";
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
