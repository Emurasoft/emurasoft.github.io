# AllowControlCharacter Property (GeneralProp Object)

Specifies whether you can type a control character with Ctrl and a letter, if the keys are not a shortcut key. Corresponds to the **Allow inserting control characters** check box in the [**General** page](../../dlg/properties/general/index) of Configuration Properties.

### \[JavaScript\]

```javascript
b = object.AllowControlCharacter;
object.AllowControlCharacter = b;
```

### \[VBScript\]

```vbscript
b = object.AllowControlCharacter
object.AllowControlCharacter = b
```

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.General.AllowControlCharacter = true;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
