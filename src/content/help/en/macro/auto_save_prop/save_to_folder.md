# SaveToFolder Property (AutoSaveProp Object)

Specifies whether the automatically saved files go to the auto save folder instead of replacing the original files. Untitled documents are saved only if this property is true. Corresponds to the **Save to auto save folder** check box in the [**Auto Save** page](../../dlg/properties/autosave/index) of Configuration Properties.

### \[JavaScript\]

```javascript
b = object.SaveToFolder;
object.SaveToFolder = b;
```

### \[VBScript\]

```vbscript
b = object.SaveToFolder
object.SaveToFolder = b
```

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.AutoSave.SaveToFolder = true;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
