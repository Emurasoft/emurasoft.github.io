# BackupProp 对象

此对象包含配置属性的 [**备份**页面](../../dlg/properties/backup/index)中的设置。要获取此对象，请使用 [`Config` 对象](../config/index)的 [`Backup`](../config/backup) 属性。更改设置后，请调用 [`Save` 方法](../config/save)。

## 属性

| 属性 | 说明 |
| --- | --- |
| [`Folder`](folder) | 指定备份文件夹。不含反斜杠的名称（例如 "backup"）表示各文件所在文件夹的子文件夹。 |
| [`RenameIfSameNameExists`](rename_if_same_name_exists) | 指定是否在同名文件已存在时，为备份文件使用其他名称。 |
| [`SaveToFolder`](save_to_folder) | 指定是否在每次保存文件时，将文件的旧版本复制到备份文件夹。 |
| [`SaveToFolderIfRecycleFailed`](save_to_folder_if_recycle_failed) | 指定是否在驱动器（例如网络驱动器）没有回收站时，将备份保存到备份文件夹。 |
| [`SaveToSameFolder`](save_to_same_folder) | 指定是否在每次保存文件时，将文件的旧版本保留在同一文件夹中。 |
| [`UseRecycleBin`](use_recycle_bin) | 指定是否在每次保存文件时，将文件的旧版本移到回收站。 |

## 示例

### \[JavaScript\]

下面的示例将备份保存到回收站。

```javascript
cfg = document.Config;
cfg.Backup.UseRecycleBin = true;
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。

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
