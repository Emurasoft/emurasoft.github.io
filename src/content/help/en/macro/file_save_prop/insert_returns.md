# InsertReturns Property (FileSaveProp Object)

Specifies whether newline characters are inserted where lines wrap when you save a file. Corresponds to the **Insert Newline characters when saving** check box in the [**Save Details** dialog box](../../dlg/properties/file/save_details/index).

### \[JavaScript\]

```javascript
b = object.InsertReturns;
object.InsertReturns = b;
```

### \[VBScript\]

```vbscript
b = object.InsertReturns
object.InsertReturns = b
```

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.FileSave.InsertReturns = false;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
