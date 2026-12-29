# NumericEntity Property (FileSaveProp Object)

Specifies whether a character that the encoding does not have is saved as a number, such as \&\#10070;. Corresponds to the **Save Unicode as HTML/XML character reference** check box in the [**Save Details** dialog box](../../dlg/properties/file/save_details/index).

### \[JavaScript\]

```javascript
b = object.NumericEntity;
object.NumericEntity = b;
```

### \[VBScript\]

```vbscript
b = object.NumericEntity
object.NumericEntity = b
```

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.FileSave.NumericEntity = true;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
