# HorizontalLine Property (ScrollProp Object)

Specifies whether a horizontal line is shown at the line of the cursor. Corresponds to the **Horizontal line** check box in the [**Scroll** page](../../dlg/properties/scroll/index) of Configuration Properties.

### \[JavaScript\]

```javascript
b = object.HorizontalLine;
object.HorizontalLine = b;
```

### \[VBScript\]

```vbscript
b = object.HorizontalLine
object.HorizontalLine = b
```

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.Scroll.HorizontalLine = true;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
