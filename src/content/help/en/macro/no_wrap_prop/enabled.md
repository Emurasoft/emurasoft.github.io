# Enabled Property (NoWrapProp Object)

Specifies whether the words of the [`List`](list) property are never divided at the end of a line. Corresponds to the **Enable no-wrap words** check box in the [**No Wrap** page](../../dlg/properties/no_wrap/index) of Configuration Properties.

### \[JavaScript\]

```javascript
b = object.Enabled;
object.Enabled = b;
```

### \[VBScript\]

```vbscript
b = object.Enabled
object.Enabled = b
```

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.NoWrap.Enabled = true;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
