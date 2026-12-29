# BackupProp 对象

此对象包含配置属性的 [**备份**页面](../../dlg/properties/backup/index)中的设置。要获取此对象，请使用 [`Config` 对象](../config/index)的 [`Backup`](../config/backup) 属性。更改设置后，请调用 [`Save` 方法](../config/save)。

## 属性

| 属性 | 说明 |
| --- | --- |
| [`Folder`](folder) | 与配置属性中 [**备份** 页面](../../dlg/properties/backup/index) 上的 **备份文件夹** 文本框对应。 |
| [`RenameIfSameNameExists`](rename_if_same_name_exists) | 与配置属性中 [**备份** 页面](../../dlg/properties/backup/index) 上的 **如果文件名已存在，重命名文件** 复选框对应。 |
| [`SaveToFolder`](save_to_folder) | 与配置属性中 [**备份** 页面](../../dlg/properties/backup/index) 上的 **保存备份文件到备份文件夹** 复选框对应。 |
| [`SaveToFolderIfRecycleFailed`](save_to_folder_if_recycle_failed) | 与配置属性中 [**备份** 页面](../../dlg/properties/backup/index) 上的 **如果回收站不可用，则保存到备份文件夹** 复选框对应。 |
| [`SaveToSameFolder`](save_to_same_folder) | 与配置属性中 [**备份** 页面](../../dlg/properties/backup/index) 上的 **保存备份文件到源文件所在文件夹** 复选框对应。 |
| [`UseRecycleBin`](use_recycle_bin) | 与配置属性中 [**备份** 页面](../../dlg/properties/backup/index) 上的 **使用回收站进行备份** 复选框对应。 |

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
