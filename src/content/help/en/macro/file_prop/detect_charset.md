# DetectCharset Property (FileProp Object)

Specifies whether EmEditor uses the encoding that is written in the file, such as charset= in HTML or encoding= in XML. Corresponds to the **Detect HTML/XML charset** check box in the [**File** page](../../dlg/properties/file/index) of Configuration Properties.

### \[JavaScript\]

```javascript
b = object.DetectCharset;
object.DetectCharset = b;
```

### \[VBScript\]

```vbscript
b = object.DetectCharset
object.DetectCharset = b
```

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.File.DetectCharset = true;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
