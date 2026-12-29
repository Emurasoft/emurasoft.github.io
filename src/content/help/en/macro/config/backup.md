# Backup Property (Config Object)

Retrieves the
[BackupProp object](../backup_prop/index).

### \[JavaScript\]

```javascript
obj = object.Backup;
```

### \[VBScript\]

```vbscript
Set obj = object.Backup
```

## Examples

### \[JavaScript\]

The following example saves the backups to the Recycle Bin.

```javascript
cfg = document.Config;
cfg.Backup.UseRecycleBin = true;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
