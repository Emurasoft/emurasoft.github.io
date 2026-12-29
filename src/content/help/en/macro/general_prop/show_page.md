# ShowPage Property (GeneralProp Object)

Specifies whether the end of each printed page and the page number are shown. Corresponds to the **Show page numbers** check box in the [**General** page](../../dlg/properties/general/index) of Configuration Properties.

### \[JavaScript\]

```javascript
b = object.ShowPage;
object.ShowPage = b;
```

### \[VBScript\]

```vbscript
b = object.ShowPage
object.ShowPage = b
```

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.General.ShowPage = true;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
