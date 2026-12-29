# SaveToFolder Property (BackupProp Object)

Specifies whether the old version of a file is copied to the backup folder each time you save the file. Corresponds to the **Save backups to backup folder** check box in the [**Backup** page](../../dlg/properties/backup/index) of Configuration Properties.

### \[JavaScript\]

```javascript
b = object.SaveToFolder;
object.SaveToFolder = b;
```

### \[VBScript\]

```vbscript
b = object.SaveToFolder
object.SaveToFolder = b
```

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.Backup.SaveToFolder = true;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
