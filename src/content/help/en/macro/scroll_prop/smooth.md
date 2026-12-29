# Smooth Property (ScrollProp Object)

Specifies whether the window scrolls smoothly. Corresponds to the **Smooth scroll** check box in the [**Scroll** page](../../dlg/properties/scroll/index) of Configuration Properties.

### \[JavaScript\]

```javascript
b = object.Smooth;
object.Smooth = b;
```

### \[VBScript\]

```vbscript
b = object.Smooth
object.Smooth = b
```

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.Scroll.Smooth = true;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
