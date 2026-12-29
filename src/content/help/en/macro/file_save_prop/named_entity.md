# NamedEntity Property (FileSaveProp Object)

Specifies whether a character that the encoding does not have is saved as its HTML name, such as \&copy;. Corresponds to the **Use Named Entity Reference** check box in the [**Save Details** dialog box](../../dlg/properties/file/save_details/index).

### \[JavaScript\]

```javascript
b = object.NamedEntity;
object.NamedEntity = b;
```

### \[VBScript\]

```vbscript
b = object.NamedEntity
object.NamedEntity = b
```

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.FileSave.NamedEntity = true;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
