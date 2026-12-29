# VerticalPage Property (ScrollProp Object)

Specifies whether you can always scroll one page down after the last line. Corresponds to the **Always enable one page vertical scroll** check box in the [**Scroll** page](../../dlg/properties/scroll/index) of Configuration Properties.

### \[JavaScript\]

```javascript
b = object.VerticalPage;
object.VerticalPage = b;
```

### \[VBScript\]

```vbscript
b = object.VerticalPage
object.VerticalPage = b
```

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.Scroll.VerticalPage = true;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
