# Enabled Property (AutoSaveProp Object)

Specifies whether documents are saved automatically at regular intervals. Corresponds to the **Auto save** check box in the [**Auto Save** page](../../dlg/properties/autosave/index) of Configuration Properties.

### \[JavaScript\]

```javascript
b = object.Enabled;
object.Enabled = b;
```

### \[VBScript\]

```vbscript
b = object.Enabled
object.Enabled = b
```

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.AutoSave.Enabled = true;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
