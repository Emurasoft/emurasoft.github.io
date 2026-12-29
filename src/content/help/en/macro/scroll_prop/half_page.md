# HalfPage Property (ScrollProp Object)

Specifies whether the PageUp and PageDown keys scroll half a page. Corresponds to the **Scroll half page** check box in the [**Scroll** page](../../dlg/properties/scroll/index) of Configuration Properties.

### \[JavaScript\]

```javascript
b = object.HalfPage;
object.HalfPage = b;
```

### \[VBScript\]

```vbscript
b = object.HalfPage
object.HalfPage = b
```

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.Scroll.HalfPage = true;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
