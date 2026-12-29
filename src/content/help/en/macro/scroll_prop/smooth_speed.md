# SmoothSpeed Property (ScrollProp Object)

Specifies the speed of smooth scrolling. Corresponds to the **Speed** slider in the [**Scroll** page](../../dlg/properties/scroll/index) of Configuration Properties.

### \[JavaScript\]

```javascript
n = object.SmoothSpeed;
object.SmoothSpeed = n;
```

### \[VBScript\]

```vbscript
n = object.SmoothSpeed
object.SmoothSpeed = n
```

## Remarks

The value can be from 1 to 9. A value outside this range raises an error.

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.Scroll.SmoothSpeed = 5;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
