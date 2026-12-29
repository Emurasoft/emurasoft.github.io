# ShowFullPath Property (FileProp Object)

Specifies whether the title of the window shows the full path of the file. Corresponds to the **Show the file name with the full path** check box in the [**File** page](../../dlg/properties/file/index) of Configuration Properties.

### \[JavaScript\]

```javascript
b = object.ShowFullPath;
object.ShowFullPath = b;
```

### \[VBScript\]

```vbscript
b = object.ShowFullPath
object.ShowFullPath = b
```

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.File.ShowFullPath = true;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
