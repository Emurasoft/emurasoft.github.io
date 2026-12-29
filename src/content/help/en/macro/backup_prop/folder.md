# Folder Property (BackupProp Object)

Specifies the backup folder. A name without a backslash, such as "backup", means a subfolder of the folder of each file. Corresponds to the **Backup folder** text box in the [**Backup** page](../../dlg/properties/backup/index) of Configuration Properties.

### \[JavaScript\]

```javascript
s = object.Folder;
object.Folder = s;
```

### \[VBScript\]

```vbscript
s = object.Folder
object.Folder = s
```

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.Backup.Folder = "C:\\Backup";
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
