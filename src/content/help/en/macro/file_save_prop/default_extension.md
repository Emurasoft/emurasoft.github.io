# DefaultExtension Property (FileSaveProp Object)

Specifies the extension that EmEditor adds if you do not type one in the Save As dialog box. Corresponds to the **Default extension** text box in the [**File** page](../../dlg/properties/file/index) of Configuration Properties.

### \[JavaScript\]

```javascript
s = object.DefaultExtension;
object.DefaultExtension = s;
```

### \[VBScript\]

```vbscript
s = object.DefaultExtension
object.DefaultExtension = s
```

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.FileSave.DefaultExtension = "txt";
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
