# AutoSave Property (Config Object)

Retrieves the [AutoSaveProp object](../auto_save_prop/index).

### \[JavaScript\]

```javascript
obj = object.AutoSave;
```

### \[VBScript\]

```vbscript
Set obj = object.AutoSave
```

## Examples

### \[JavaScript\]

The following example turns on Auto Save, every 5 minutes.

```javascript
cfg = document.Config;
cfg.AutoSave.Enabled = true;
cfg.AutoSave.Interval = 5;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
