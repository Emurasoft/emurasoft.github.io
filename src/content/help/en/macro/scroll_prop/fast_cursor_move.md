# FastCursorMove Property (ScrollProp Object)

Specifies whether the cursor moves two characters or lines at a time while you hold down an arrow key. Corresponds to the **Faster cursor movement** check box in the [**Scroll** page](../../dlg/properties/scroll/index) of Configuration Properties.

### \[JavaScript\]

```javascript
b = object.FastCursorMove;
object.FastCursorMove = b;
```

### \[VBScript\]

```vbscript
b = object.FastCursorMove
object.FastCursorMove = b
```

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.Scroll.FastCursorMove = true;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
