# General Property (Config Object)

Retrieves the [GeneralProp object](../general_prop/index).

### \[JavaScript\]

```javascript
obj = object.General;
```

### \[VBScript\]

```vbscript
Set obj = object.General
```

## Examples

### \[JavaScript\]

The following example shows the ruler and the line numbers.

```javascript
cfg = document.Config;
cfg.General.ShowRuler = true;
cfg.General.ShowLineNumbers = true;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
