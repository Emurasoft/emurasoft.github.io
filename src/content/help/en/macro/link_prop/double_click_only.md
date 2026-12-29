# DoubleClickOnly Property (LinkProp Object)

Specifies whether a single click does not open links and other active strings. Corresponds to the **Enable double-clicking only** check box in the [**Link** page](../../dlg/properties/link/index) of Configuration Properties.

### \[JavaScript\]

```javascript
b = object.DoubleClickOnly;
object.DoubleClickOnly = b;
```

### \[VBScript\]

```vbscript
b = object.DoubleClickOnly
object.DoubleClickOnly = b
```

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.Link.DoubleClickOnly = true;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
