# NameUntitled Property (FileSaveProp Object)

Specifies whether EmEditor uses the first line of an untitled document as its file name. Corresponds to the **Automatically name Untitled document** check box in the [**Save Details** dialog box](../../dlg/properties/file/save_details/index).

### \[JavaScript\]

```javascript
b = object.NameUntitled;
object.NameUntitled = b;
```

### \[VBScript\]

```vbscript
b = object.NameUntitled
object.NameUntitled = b
```

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.FileSave.NameUntitled = true;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
