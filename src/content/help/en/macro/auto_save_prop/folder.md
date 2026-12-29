# Folder Property (AutoSaveProp Object)

Specifies the folder for the automatically saved files. It is used only if the [`SaveToFolder`](save_to_folder) property is true. Corresponds to the **Auto save folder** text box in the [**Auto Save** page](../../dlg/properties/autosave/index) of Configuration Properties.

### \[JavaScript\]

```javascript
s = object.Folder;
object.Folder = s;
```

### \[VBScript\]

```vbscript
s = object.Folder
object.Folder = s
```

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.AutoSave.Folder = "C:\\AutoSave";
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
