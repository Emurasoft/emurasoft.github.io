# SetInitialFolder Property (FileNewProp Object)

Specifies whether the Save As dialog box shows the folder of the [`InitialFolder`](initial_folder) property for a new file. Corresponds to the **Set initial folder** check box in the [**New File Details** dialog box](../../dlg/properties/file/new_details/index).

### \[JavaScript\]

```javascript
b = object.SetInitialFolder;
object.SetInitialFolder = b;
```

### \[VBScript\]

```vbscript
b = object.SetInitialFolder
object.SetInitialFolder = b
```

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.FileNew.SetInitialFolder = true;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 14.1 or later.
