# DetectUnicodeSignature Property (FileProp Object)

Specifies whether EmEditor uses the Unicode signature (BOM) of a file to select the encoding. Corresponds to the **Detect Unicode signature (BOM)** check box in the [**File** page](../../dlg/properties/file/index) of Configuration Properties.

### \[JavaScript\]

```javascript
b = object.DetectUnicodeSignature;
object.DetectUnicodeSignature = b;
```

### \[VBScript\]

```vbscript
b = object.DetectUnicodeSignature
object.DetectUnicodeSignature = b
```

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.File.DetectUnicodeSignature = true;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
