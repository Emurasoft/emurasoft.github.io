# DetectAll Property (FileProp Object)

Specifies whether EmEditor guesses the encoding from all available encodings when it opens a file. The guess can be wrong, especially for small files. Corresponds to the **Detect all** check box in the [**File** page](../../dlg/properties/file/index) of Configuration Properties.

### \[JavaScript\]

```javascript
b = object.DetectAll;
object.DetectAll = b;
```

### \[VBScript\]

```vbscript
b = object.DetectAll
object.DetectAll = b
```

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.File.DetectAll = true;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
