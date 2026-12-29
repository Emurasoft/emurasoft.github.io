# NoFullPathIfNotActive Property (FileProp Object)

Specifies whether the title shows only the file name while the window is not active. Corresponds to the **Without the full path if not active** check box in the [**File** page](../../dlg/properties/file/index) of Configuration Properties.

### \[JavaScript\]

```javascript
b = object.NoFullPathIfNotActive;
object.NoFullPathIfNotActive = b;
```

### \[VBScript\]

```vbscript
b = object.NoFullPathIfNotActive
object.NoFullPathIfNotActive = b
```

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.File.NoFullPathIfNotActive = true;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
