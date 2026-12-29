# DetectTSV Property (FileProp Object)

Specifies whether a file is opened in the second CSV mode if it has this format. Corresponds to the second CSV format in the **CSV files to detect** list box in the [**File** page](../../dlg/properties/file/index) of Configuration Properties.

### \[JavaScript\]

```javascript
b = object.DetectTSV;
object.DetectTSV = b;
```

### \[VBScript\]

```vbscript
b = object.DetectTSV
object.DetectTSV = b
```

## Remarks

This property applies to the second CSV format defined in the [**CSV** page](../../dlg/customize/csv/index) of the **Customize** dialog box. By default, the second CSV format is **Tab-separated**.

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.File.DetectTSV = true;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 9.00 or later.
