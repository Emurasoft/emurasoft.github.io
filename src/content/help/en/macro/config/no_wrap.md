# NoWrap Property (Config Object)

Retrieves the [NoWrapProp object](../no_wrap_prop/index).

### \[JavaScript\]

```javascript
obj = object.NoWrap;
```

### \[VBScript\]

```vbscript
Set obj = object.NoWrap
```

## Examples

### \[JavaScript\]

The following example adds a word that is not divided at the end of a line.

```javascript
cfg = document.Config;
cfg.NoWrap.Enabled = true;
cfg.NoWrap.List.Add( "New York", true );
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
