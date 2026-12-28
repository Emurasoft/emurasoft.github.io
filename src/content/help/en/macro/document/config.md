# Config Property (Document Object)

Retrieves the [`Config` Object](../config/index).

### \[JavaScript\]

```javascript
cfg = document.Config;
```

### \[VBScript\]

```vbscript
Set cfg = document.Config
```

## Remarks

This property retrieves the configuration of the active document.

## Examples

### \[JavaScript\]

The following example sets the tab size of the current configuration to 4, and saves the configuration.

```javascript
cfg = document.Config;
cfg.Indent.TabColumns = 4;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
