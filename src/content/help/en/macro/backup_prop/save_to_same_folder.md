# SaveToSameFolder Property (BackupProp Object)

Specifies whether the old version of a file is kept in the same folder each time you save the file. Corresponds to the **Save backups to the same folder** check box in the [**Backup** page](../../dlg/properties/backup/index) of Configuration Properties.

### \[JavaScript\]

```javascript
b = object.SaveToSameFolder;
object.SaveToSameFolder = b;
```

### \[VBScript\]

```vbscript
b = object.SaveToSameFolder
object.SaveToSameFolder = b
```

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.Backup.SaveToSameFolder = true;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
