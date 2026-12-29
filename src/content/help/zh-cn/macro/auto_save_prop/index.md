# AutoSaveProp 对象

此对象包含配置属性的 [**自动保存**页面](../../dlg/properties/autosave/index)中的设置。要获取此对象，请使用 [`Config` 对象](../config/index)的 [`AutoSave`](../config/auto_save) 属性。更改设置后，请调用 [`Save` 方法](../config/save)。

## 属性

| 属性 | 说明 |
| --- | --- |
| [`Enabled`](enabled) | 与配置属性中 [**自动保存** 页面](../../dlg/properties/autosave/index) 上的 **自动保存间隔** 复选框对应。 |
| [`Folder`](folder) | 与配置属性中 [**自动保存** 页面](../../dlg/properties/autosave/index) 上的 **自动保存文件夹** 文本框对应。 |
| [`Interval`](interval) | 与配置属性中 [**自动保存** 页面](../../dlg/properties/autosave/index) 上的 **间隔分钟** 文本框对应。 |
| [`RenameIfSameNameExists`](rename_if_same_name_exists) | 与配置属性中 [**自动保存** 页面](../../dlg/properties/autosave/index) 上的 **如果文件名已存在，重命名文件** 复选框对应。 |
| [`SaveToFolder`](save_to_folder) | 与配置属性中 [**自动保存** 页面](../../dlg/properties/autosave/index) 上的 **保存到自动保存文件夹** 复选框对应。 |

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
