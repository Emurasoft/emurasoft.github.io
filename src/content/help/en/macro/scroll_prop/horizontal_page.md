# HorizontalPage Property (ScrollProp Object)

Specifies whether you can always scroll one page to the right, even if the lines are short. Corresponds to the **Always enable one page horizontal scroll** check box in the [**Scroll** page](../../dlg/properties/scroll/index) of Configuration Properties.

### \[JavaScript\]

```javascript
b = object.HorizontalPage;
object.HorizontalPage = b;
```

### \[VBScript\]

```vbscript
b = object.HorizontalPage
object.HorizontalPage = b
```

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.Scroll.HorizontalPage = true;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
