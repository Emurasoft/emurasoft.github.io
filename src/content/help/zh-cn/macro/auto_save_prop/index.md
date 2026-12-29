# AutoSaveProp 对象

此对象包含配置属性的 [**自动保存**页面](../../dlg/properties/autosave/index)中的设置。要获取此对象，请使用 [`Config` 对象](../config/index)的 [`AutoSave`](../config/auto_save) 属性。更改设置后，请调用 [`Save` 方法](../config/save)。

## 属性

| 属性 | 说明 |
| --- | --- |
| [`Enabled`](enabled) | 指定是否定期自动保存文档。 |
| [`Folder`](folder) | 指定用于保存自动保存文件的文件夹。仅当 [`SaveToFolder`](save_to_folder) 属性为 true 时使用。 |
| [`Interval`](interval) | 指定自动保存文档的时间间隔，以分钟为单位。 |
| [`RenameIfSameNameExists`](rename_if_same_name_exists) | 指定是否在同名文件已存在时，为自动保存的文件使用其他名称。 |
| [`SaveToFolder`](save_to_folder) | 指定是否将自动保存的文件保存到自动保存文件夹，而不是替换原始文件。仅当此属性为 true 时，才会保存无标题文档。 |

## 示例

### \[JavaScript\]

下面的示例打开自动保存，每 5 分钟保存一次。

```javascript
cfg = document.Config;
cfg.AutoSave.Enabled = true;
cfg.AutoSave.Interval = 5;
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。

```{toctree}
:hidden:
:maxdepth: 1
enabled
folder
interval
rename_if_same_name_exists
save_to_folder
```
