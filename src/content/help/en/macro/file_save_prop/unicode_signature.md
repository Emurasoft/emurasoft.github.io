# UnicodeSignature Property (FileSaveProp Object)

Specifies whether a Unicode signature (BOM) is added when you save a file in UTF-8 or UTF-16. Corresponds to the **Add a Unicode signature (BOM)** check box in the [**Save Details** dialog box](../../dlg/properties/file/save_details/index).

### \[JavaScript\]

```javascript
b = object.UnicodeSignature;
object.UnicodeSignature = b;
```

### \[VBScript\]

```vbscript
b = object.UnicodeSignature
object.UnicodeSignature = b
```

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.FileSave.UnicodeSignature = false;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
