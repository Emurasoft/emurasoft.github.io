# VerticalBar Property (ScrollProp Object)

Specifies when the vertical scroll bar is shown. Corresponds to the **Vertical scroll bar** drop-down list box in the [**Scroll** page](../../dlg/properties/scroll/index) of Configuration Properties.

### \[JavaScript\]

```javascript
n = object.VerticalBar;
object.VerticalBar = n;
```

### \[VBScript\]

```vbscript
n = object.VerticalBar
object.VerticalBar = n
```

## Remarks

The value is one of the following.

|     |     |
| --- | --- |
| 0 | Does not display the vertical scroll bar. |
| 1 | Displays the vertical scroll bar only when necessary. |
| 2 | Always displays the vertical scroll bar. |

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.Scroll.VerticalBar = 1;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
