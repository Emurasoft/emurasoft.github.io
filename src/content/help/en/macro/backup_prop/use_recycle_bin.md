# UseRecycleBin Property (BackupProp Object)

Specifies whether the old version of a file goes to the Recycle Bin each time you save the file. Corresponds to the **Use Recycle Bin for backup** check box in the [**Backup** page](../../dlg/properties/backup/index) of Configuration Properties.

### \[JavaScript\]

```javascript
b = object.UseRecycleBin;
object.UseRecycleBin = b;
```

### \[VBScript\]

```vbscript
b = object.UseRecycleBin
object.UseRecycleBin = b
```

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.Backup.UseRecycleBin = true;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
