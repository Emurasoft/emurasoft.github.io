# BackupProp Object

This object has the settings of the [**Backup** page](../../dlg/properties/backup/index) of **Configuration Properties**. To get it, use the [`Backup`](../config/backup) property of the [`Config` object](../config/index). After you change the settings, call the [`Save` method](../config/save).

## Properties

| Property | Description |
| --- | --- |
| [`Folder`](folder) | Corresponds to the **Backup folder** text box in the [**Backup** page](../../dlg/properties/backup/index) of Configuration Properties. |
| [`RenameIfSameNameExists`](rename_if_same_name_exists) | Corresponds to the **Rename if the file name already exists** check box in the [**Backup** page](../../dlg/properties/backup/index) of Configuration Properties. |
| [`SaveToFolder`](save_to_folder) | Corresponds to the **Save backups to backup folder** check box in the [**Backup** page](../../dlg/properties/backup/index) of Configuration Properties. |
| [`SaveToFolderIfRecycleFailed`](save_to_folder_if_recycle_failed) | Corresponds to the **Save to backup folder if the Recycle Bin is not available** check box in the [**Backup** page](../../dlg/properties/backup/index) of Configuration Properties. |
| [`SaveToSameFolder`](save_to_same_folder) | Corresponds to the **Save backups to the same folder** check box in the [**Backup** page](../../dlg/properties/backup/index) of Configuration Properties. |
| [`UseRecycleBin`](use_recycle_bin) | Corresponds to the **Use Recycle Bin for backup** check box in the [**Backup** page](../../dlg/properties/backup/index) of Configuration Properties. |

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

```{toctree}
:hidden:
:maxdepth: 1
folder
rename_if_same_name_exists
save_to_folder
save_to_folder_if_recycle_failed
save_to_same_folder
use_recycle_bin
```
