# AutoSaveProp Object

This object has the settings of the [**Auto Save** page](../../dlg/properties/autosave/index) of **Configuration Properties**. To get it, use the [`AutoSave`](../config/auto_save) property of the [`Config` object](../config/index). After you change the settings, call the [`Save` method](../config/save).

## Properties

| Property | Description |
| --- | --- |
| [`Enabled`](enabled) | Corresponds to the **Auto save** check box in the [**Auto Save** page](../../dlg/properties/autosave/index) of Configuration Properties. |
| [`Folder`](folder) | Corresponds to the **Auto save folder** text box in the [**Auto Save** page](../../dlg/properties/autosave/index) of Configuration Properties. |
| [`Interval`](interval) | Corresponds to the Minutes text box in the [**Auto Save** page](../../dlg/properties/autosave/index) of Configuration Properties. |
| [`RenameIfSameNameExists`](rename_if_same_name_exists) | Corresponds to the **Rename if the file name already exists** check box in the [**Auto Save** page](../../dlg/properties/autosave/index) of Configuration Properties. |
| [`SaveToFolder`](save_to_folder) | Corresponds to the **Save to auto save folder** check box in the [**Auto Save** page](../../dlg/properties/autosave/index) of Configuration Properties. |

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
