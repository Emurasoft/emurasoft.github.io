# ShowLineNumbers Property (GeneralProp Object)

Specifies whether line numbers are shown at the left. Corresponds to the **Show line numbers** check box in the [**General** page](../../dlg/properties/general/index) of Configuration Properties.

### \[JavaScript\]

```javascript
b = object.ShowLineNumbers;
object.ShowLineNumbers = b;
```

### \[VBScript\]

```vbscript
b = object.ShowLineNumbers
object.ShowLineNumbers = b
```

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.General.ShowLineNumbers = true;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
