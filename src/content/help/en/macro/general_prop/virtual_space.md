# VirtualSpace Property (GeneralProp Object)

Specifies whether the cursor can move beyond the end of a line. Corresponds to the **Enable virtual space** check box in the [**General** page](../../dlg/properties/general/index) of Configuration Properties.

### \[JavaScript\]

```javascript
b = object.VirtualSpace;
object.VirtualSpace = b;
```

### \[VBScript\]

```vbscript
b = object.VirtualSpace
object.VirtualSpace = b
```

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.General.VirtualSpace = true;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
