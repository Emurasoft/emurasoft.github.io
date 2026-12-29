# DeleteEmpty Property (FileSaveProp Object)

Specifies whether the file is deleted if you save an empty document. Corresponds to the **Delete empty files when saving** check box in the [**Save Details** dialog box](../../dlg/properties/file/save_details/index).

### \[JavaScript\]

```javascript
b = object.DeleteEmpty;
object.DeleteEmpty = b;
```

### \[VBScript\]

```vbscript
b = object.DeleteEmpty
object.DeleteEmpty = b
```

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.FileSave.DeleteEmpty = true;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
