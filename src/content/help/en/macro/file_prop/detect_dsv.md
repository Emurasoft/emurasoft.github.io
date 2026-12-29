# DetectDSV Property (FileProp Object)

Specifies whether a file is opened in the third CSV mode if it has this format. Corresponds to the third CSV format in the **CSV files to detect** list box in the [**File** page](../../dlg/properties/file/index) of Configuration Properties.

### \[JavaScript\]

```javascript
b = object.DetectDSV;
object.DetectDSV = b;
```

### \[VBScript\]

```vbscript
b = object.DetectDSV
object.DetectDSV = b
```

## Remarks

This property applies to the third CSV format defined in the [**CSV** page](../../dlg/customize/csv/index) of the **Customize** dialog box. By default, the third CSV format is **Semicolon separated**.

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.File.DetectDSV = true;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 9.00 or later.
