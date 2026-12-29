# WordWrap Property (WrapProp Object)

Specifies whether lines wrap between words, so that no word is divided. Corresponds to the **Word wrap** check box in the [**Wrap** page](../../dlg/properties/wrap/index) of Configuration Properties.

### \[JavaScript\]

```javascript
b = object.WordWrap;
object.WordWrap = b;
```

### \[VBScript\]

```vbscript
b = object.WordWrap
object.WordWrap = b
```

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.Wrap.WordWrap = true;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
