# PasteAnsi Property (GeneralProp Object)

Specifies whether text is always pasted in the default encoding of the system instead of Unicode. Corresponds to the **Always paste as the system default encoding** check box in the [**General** page](../../dlg/properties/general/index) of Configuration Properties.

### \[JavaScript\]

```javascript
b = object.PasteAnsi;
object.PasteAnsi = b;
```

### \[VBScript\]

```vbscript
b = object.PasteAnsi
object.PasteAnsi = b
```

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.General.PasteAnsi = false;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
