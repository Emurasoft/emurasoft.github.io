# DBCharURL Property (LinkProp Object)

Specifies whether web and email addresses can contain full-width characters. Corresponds to the **URIs and mail addresses can include full-width Unicode characters** check box in the [**Link** page](../../dlg/properties/link/index) of Configuration Properties.

### \[JavaScript\]

```javascript
b = object.DBCharURL;
object.DBCharURL = b;
```

### \[VBScript\]

```vbscript
b = object.DBCharURL
object.DBCharURL = b
```

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.Link.DBCharURL = false;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
