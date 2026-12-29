# DeleteSpacesAtEnd Property (FileSaveProp Object)

Specifies whether the spaces at the end of lines are deleted each time you save a file. Corresponds to the **Delete spaces at end of lines** check box in the [**Save Details** dialog box](../../dlg/properties/file/save_details/index).

### \[JavaScript\]

```javascript
b = object.DeleteSpacesAtEnd;
object.DeleteSpacesAtEnd = b;
```

### \[VBScript\]

```vbscript
b = object.DeleteSpacesAtEnd
object.DeleteSpacesAtEnd = b
```

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.FileSave.DeleteSpacesAtEnd = true;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
