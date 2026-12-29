# DetectUTF8 Property (FileProp Object)

Specifies whether EmEditor checks if a file is in UTF-8. Corresponds to the **Detect UTF-8** check box in the [**File** page](../../dlg/properties/file/index) of Configuration Properties.

### \[JavaScript\]

```javascript
b = object.DetectUTF8;
object.DetectUTF8 = b;
```

### \[VBScript\]

```vbscript
b = object.DetectUTF8
object.DetectUTF8 = b
```

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.File.DetectUTF8 = true;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
