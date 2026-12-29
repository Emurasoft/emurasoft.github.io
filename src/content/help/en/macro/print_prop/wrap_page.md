# WrapPage Property (PrintProp Object)

Specifies whether lines wrap at the width of the paper when you print. Corresponds to the **Wrap by page when printing** check box in the [**Print** page](../../dlg/properties/print/index) of Configuration Properties.

### \[JavaScript\]

```javascript
b = object.WrapPage;
object.WrapPage = b;
```

### \[VBScript\]

```vbscript
b = object.WrapPage
object.WrapPage = b
```

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.Print.WrapPage = true;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
