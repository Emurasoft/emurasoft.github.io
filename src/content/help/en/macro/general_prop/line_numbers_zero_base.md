# LineNumbersZeroBase Property (GeneralProp Object)

Specifies whether the line and column numbers on the screen start from 0. The numbers in macros do not change. Corresponds to the **Show zero-based line/column numbers** check box in the [**General** page](../../dlg/properties/general/index) of Configuration Properties.

### \[JavaScript\]

```javascript
b = object.LineNumbersZeroBase;
object.LineNumbersZeroBase = b;
```

### \[VBScript\]

```vbscript
b = object.LineNumbersZeroBase
object.LineNumbersZeroBase = b
```

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.General.LineNumbersZeroBase = true;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 26.1 or later.
