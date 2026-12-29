# InitialFolder Property (FileNewProp Object)

Specifies the folder that the Save As dialog box shows for a new file. It is used only if the [`SetInitialFolder`](set_initial_folder) property is true. Corresponds to the **Initial Folder** text box in the [**New File Details** dialog box](../../dlg/properties/file/new_details/index).

### \[JavaScript\]

```javascript
s = object.InitialFolder;
object.InitialFolder = s;
```

### \[VBScript\]

```vbscript
s = object.InitialFolder
object.InitialFolder = s
```

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.FileNew.InitialFolder = "C:\\Work";
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 14.1 or later.
