# AlwaysEnabled Property (FileSaveProp Object)

Specifies whether the Save command is available even if the document is not changed. Corresponds to the **Always enable saving** check box in the [**Save Details** dialog box](../../dlg/properties/file/save_details/index).

### \[JavaScript\]

```javascript
b = object.AlwaysEnabled;
object.AlwaysEnabled = b;
```

### \[VBScript\]

```vbscript
b = object.AlwaysEnabled
object.AlwaysEnabled = b
```

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.FileSave.AlwaysEnabled = true;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
