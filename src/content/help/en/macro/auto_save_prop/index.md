# AutoSaveProp Object

This object has the settings of the [**Auto Save** page](../../dlg/properties/autosave/index) of **Configuration Properties**. To get it, use the [`AutoSave`](../config/auto_save) property of the [`Config` object](../config/index). After you change the settings, call the [`Save` method](../config/save).

## Properties

| Property | Description |
| --- | --- |
| [`Enabled`](enabled) | Specifies whether documents are saved automatically at regular intervals. |
| [`Folder`](folder) | Specifies the folder for the automatically saved files. It is used only if the [`SaveToFolder`](save_to_folder) property is true. |
| [`Interval`](interval) | Specifies how often documents are saved automatically, in minutes. |
| [`RenameIfSameNameExists`](rename_if_same_name_exists) | Specifies whether an automatically saved file gets another name if a file with the same name exists. |
| [`SaveToFolder`](save_to_folder) | Specifies whether the automatically saved files go to the auto save folder instead of replacing the original files. Untitled documents are saved only if this property is true. |

## Examples

### \[JavaScript\]

The following example turns on Auto Save, every 5 minutes.

```javascript
cfg = document.Config;
cfg.AutoSave.Enabled = true;
cfg.AutoSave.Interval = 5;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.

```{toctree}
:hidden:
:maxdepth: 1
enabled
folder
interval
rename_if_same_name_exists
save_to_folder
```
