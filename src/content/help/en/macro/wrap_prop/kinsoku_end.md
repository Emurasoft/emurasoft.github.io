# KinsokuEnd Property (WrapProp Object)

Specifies the characters that a wrapped line cannot end with. Corresponds to the **Not allowed at line end** text box in the [**Wrap** page](../../dlg/properties/wrap/index) of Configuration Properties.

### \[JavaScript\]

```javascript
str = object.KinsokuEnd;
object.KinsokuEnd = str;
```

### \[VBScript\]

```vbscript
str = object.KinsokuEnd
object.KinsokuEnd = str
```

## Remarks

The string can be up to 127 characters.

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.Wrap.KinsokuEnd = "([{";
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
