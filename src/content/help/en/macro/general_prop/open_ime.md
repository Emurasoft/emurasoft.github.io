# OpenIME Property (GeneralProp Object)

Specifies whether the input method editor (IME) is on when you start EmEditor. Corresponds to the **Run input method editor** check box in the [**General** page](../../dlg/properties/general/index) of Configuration Properties.

### \[JavaScript\]

```javascript
b = object.OpenIME;
object.OpenIME = b;
```

### \[VBScript\]

```vbscript
b = object.OpenIME
object.OpenIME = b
```

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.General.OpenIME = true;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
