# ShowRuler Property (GeneralProp Object)

Specifies whether the ruler is shown at the top. Corresponds to the **Show ruler** check box in the [**General** page](../../dlg/properties/general/index) of Configuration Properties.

### \[JavaScript\]

```javascript
b = object.ShowRuler;
object.ShowRuler = b;
```

### \[VBScript\]

```vbscript
b = object.ShowRuler
object.ShowRuler = b
```

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.General.ShowRuler = true;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
