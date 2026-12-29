# Link Property (Config Object)

Retrieves the [LinkProp object](../link_prop/index).

### \[JavaScript\]

```javascript
obj = object.Link;
```

### \[VBScript\]

```vbscript
Set obj = object.Link
```

## Examples

### \[JavaScript\]

The following example makes a double-click necessary to open a link.

```javascript
cfg = document.Config;
cfg.Link.DoubleClickOnly = true;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
