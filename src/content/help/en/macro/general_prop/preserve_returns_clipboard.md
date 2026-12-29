# PreserveReturnsClipboard Property (GeneralProp Object)

Specifies whether the newline characters stay the same when you copy and paste text. Corresponds to the **Preserve newline characters on the clipboard** check box in the [**General** page](../../dlg/properties/general/index) of Configuration Properties.

### \[JavaScript\]

```javascript
b = object.PreserveReturnsClipboard;
object.PreserveReturnsClipboard = b;
```

### \[VBScript\]

```vbscript
b = object.PreserveReturnsClipboard
object.PreserveReturnsClipboard = b
```

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.General.PreserveReturnsClipboard = true;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
