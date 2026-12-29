# Wrap Property (Config Object)

Retrieves the [WrapProp object](../wrap_prop/index).

### \[JavaScript\]

```javascript
obj = object.Wrap;
```

### \[VBScript\]

```vbscript
Set obj = object.Wrap
```

## Examples

### \[JavaScript\]

The following example does not divide words at the end of a line.

```javascript
cfg = document.Config;
cfg.Wrap.WordWrap = true;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
