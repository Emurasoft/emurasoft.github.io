# CrLfDifferent Property (MarkProp Object)

Specifies whether CR and LF have different marks. Corresponds to the **Show CR and LF with different marks** check box in the [**Marks** page](../../dlg/properties/marks/index) of Configuration Properties.

### \[JavaScript\]

```javascript
b = object.CrLfDifferent;
object.CrLfDifferent = b;
```

### \[VBScript\]

```vbscript
b = object.CrLfDifferent
object.CrLfDifferent = b
```

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.Mark.CrLfDifferent = true;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
