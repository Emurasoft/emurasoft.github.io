# Kinsoku Property (WrapProp Object)

Specifies whether the characters of the [`KinsokuBegin`](kinsoku_begin) and [`KinsokuEnd`](kinsoku_end) properties are kept away from the start and the end of lines. Corresponds to the **Wrap these characters** check box in the [**Wrap** page](../../dlg/properties/wrap/index) of Configuration Properties.

### \[JavaScript\]

```javascript
b = object.Kinsoku;
object.Kinsoku = b;
```

### \[VBScript\]

```vbscript
b = object.Kinsoku
object.Kinsoku = b
```

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.Wrap.Kinsoku = true;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
