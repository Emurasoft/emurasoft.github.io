# BackupProp Object

This object has the settings of the [**Backup** page](../../dlg/properties/backup/index) of **Configuration Properties**. To get it, use the [`Backup`](../config/backup) property of the [`Config` object](../config/index). After you change the settings, call the [`Save` method](../config/save).

## Properties

| Property | Description |
| --- | --- |
| [`Folder`](folder) | Specifies the backup folder. A name without a backslash, such as "backup", means a subfolder of the folder of each file. |
| [`RenameIfSameNameExists`](rename_if_same_name_exists) | Specifies whether a backup gets another name if a file with the same name exists. |
| [`SaveToFolder`](save_to_folder) | Specifies whether the old version of a file is copied to the backup folder each time you save the file. |
| [`SaveToFolderIfRecycleFailed`](save_to_folder_if_recycle_failed) | Specifies whether the backup goes to the backup folder if the drive has no Recycle Bin, such as a network drive. |
| [`SaveToSameFolder`](save_to_same_folder) | Specifies whether the old version of a file is kept in the same folder each time you save the file. |
| [`UseRecycleBin`](use_recycle_bin) | Specifies whether the old version of a file goes to the Recycle Bin each time you save the file. |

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
