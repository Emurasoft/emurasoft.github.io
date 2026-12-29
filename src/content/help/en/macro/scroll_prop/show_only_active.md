# ShowOnlyActive Property (ScrollProp Object)

Specifies whether only the active pane of a split window has scroll bars. Corresponds to the **Show scroll bars only in active pane** check box in the [**Scroll** page](../../dlg/properties/scroll/index) of Configuration Properties.

### \[JavaScript\]

```javascript
b = object.ShowOnlyActive;
object.ShowOnlyActive = b;
```

### \[VBScript\]

```vbscript
b = object.ShowOnlyActive
object.ShowOnlyActive = b
```

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.Scroll.ShowOnlyActive = true;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
