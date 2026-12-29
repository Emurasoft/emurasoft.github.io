# HorizontalGrid Property (ScrollProp Object)

Specifies whether a horizontal line is shown under each line. Corresponds to the **Horizontal Grid** check box in the [**Scroll** page](../../dlg/properties/scroll/index) of Configuration Properties.

### \[JavaScript\]

```javascript
b = object.HorizontalGrid;
object.HorizontalGrid = b;
```

### \[VBScript\]

```vbscript
b = object.HorizontalGrid
object.HorizontalGrid = b
```

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.Scroll.HorizontalGrid = true;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 10.00 or later.
