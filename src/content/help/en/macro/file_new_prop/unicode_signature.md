# UnicodeSignature Property (FileNewProp Object)

Specifies whether new files in UTF-8 or UTF-16 have a Unicode signature (BOM). Corresponds to the **Add a Unicode signature (BOM)** check box in the [**New File Details** dialog box](../../dlg/properties/file/new_details/index).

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
cfg.FileNew.UnicodeSignature = false;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
