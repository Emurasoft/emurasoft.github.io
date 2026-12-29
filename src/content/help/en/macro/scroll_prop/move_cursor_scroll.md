# MoveCursorScroll Property (ScrollProp Object)

Specifies whether the cursor moves when you scroll. Corresponds to the **Move cursor by scrolling** check box in the [**Scroll** page](../../dlg/properties/scroll/index) of Configuration Properties.

### \[JavaScript\]

```javascript
b = object.MoveCursorScroll;
object.MoveCursorScroll = b;
```

### \[VBScript\]

```vbscript
b = object.MoveCursorScroll
object.MoveCursorScroll = b
```

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.Scroll.MoveCursorScroll = true;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
