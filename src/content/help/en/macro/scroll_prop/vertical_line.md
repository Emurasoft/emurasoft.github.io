# VerticalLine Property (ScrollProp Object)

Specifies whether a vertical line is shown at the column of the cursor. Corresponds to the **Vertical line** check box in the [**Scroll** page](../../dlg/properties/scroll/index) of Configuration Properties.

### \[JavaScript\]

```javascript
b = object.VerticalLine;
object.VerticalLine = b;
```

### \[VBScript\]

```vbscript
b = object.VerticalLine
object.VerticalLine = b
```

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.Scroll.VerticalLine = true;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
