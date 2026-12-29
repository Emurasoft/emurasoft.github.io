# WordWrapAfterMarks Property (WrapProp Object)

Specifies whether a line can also wrap after punctuation marks. Corresponds to the **Enable word wrap after marks** check box in the [**Wrap** page](../../dlg/properties/wrap/index) of Configuration Properties.

### \[JavaScript\]

```javascript
b = object.WordWrapAfterMarks;
object.WordWrapAfterMarks = b;
```

### \[VBScript\]

```vbscript
b = object.WordWrapAfterMarks
object.WordWrapAfterMarks = b
```

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.Wrap.WordWrapAfterMarks = true;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
