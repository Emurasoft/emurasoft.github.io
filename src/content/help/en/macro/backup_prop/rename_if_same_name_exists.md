# RenameIfSameNameExists Property (BackupProp Object)

Specifies whether a backup gets another name if a file with the same name exists. Corresponds to the **Rename if the file name already exists** check box in the [**Backup** page](../../dlg/properties/backup/index) of Configuration Properties.

### \[JavaScript\]

```javascript
b = object.RenameIfSameNameExists;
object.RenameIfSameNameExists = b;
```

### \[VBScript\]

```vbscript
b = object.RenameIfSameNameExists
object.RenameIfSameNameExists = b
```

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.Backup.RenameIfSameNameExists = true;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
