# KanaURL Property (LinkProp Object)

Specifies whether web and email addresses can contain half-width characters that are not ASCII, such as half-width katakana. Corresponds to the **URIs and mail addresses can include half-width Unicode characters** check box in the [**Link** page](../../dlg/properties/link/index) of Configuration Properties.

### \[JavaScript\]

```javascript
b = object.KanaURL;
object.KanaURL = b;
```

### \[VBScript\]

```vbscript
b = object.KanaURL
object.KanaURL = b
```

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.Link.KanaURL = false;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
