# HorizontalBar Property (ScrollProp Object)

Specifies when the horizontal scroll bar is shown. Corresponds to the **Horizontal scroll bar** drop-down list box in the [**Scroll** page](../../dlg/properties/scroll/index) of Configuration Properties.

### \[JavaScript\]

```javascript
n = object.HorizontalBar;
object.HorizontalBar = n;
```

### \[VBScript\]

```vbscript
n = object.HorizontalBar
object.HorizontalBar = n
```

## Remarks

The value is one of the following.

|     |     |
| --- | --- |
| 0 | Does not display the horizontal scroll bar. |
| 1 | Displays the horizontal scroll bar only when necessary. |
| 2 | Always displays the horizontal scroll bar. |

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.Scroll.HorizontalBar = 1;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
