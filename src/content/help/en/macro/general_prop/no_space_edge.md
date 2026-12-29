# NoSpaceEdge Property (GeneralProp Object)

Specifies whether the text starts right at the left edge of the window if line numbers are not shown. Corresponds to the **No space at the left edge of the window** check box in the [**General** page](../../dlg/properties/general/index) of Configuration Properties.

### \[JavaScript\]

```javascript
b = object.NoSpaceEdge;
object.NoSpaceEdge = b;
```

### \[VBScript\]

```vbscript
b = object.NoSpaceEdge
object.NoSpaceEdge = b
```

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.General.NoSpaceEdge = true;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
