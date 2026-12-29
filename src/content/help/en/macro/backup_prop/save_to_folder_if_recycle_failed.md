# SaveToFolderIfRecycleFailed Property (BackupProp Object)

Specifies whether the backup goes to the backup folder if the drive has no Recycle Bin, such as a network drive. Corresponds to the **Save to backup folder if the Recycle Bin is not available** check box in the [**Backup** page](../../dlg/properties/backup/index) of Configuration Properties.

### \[JavaScript\]

```javascript
b = object.SaveToFolderIfRecycleFailed;
object.SaveToFolderIfRecycleFailed = b;
```

### \[VBScript\]

```vbscript
b = object.SaveToFolderIfRecycleFailed
object.SaveToFolderIfRecycleFailed = b
```

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.Backup.SaveToFolderIfRecycleFailed = true;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
