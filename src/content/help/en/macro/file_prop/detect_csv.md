# DetectCSV Property (FileProp Object)

Specifies whether a file is opened in the first CSV mode if it has this format. Corresponds to the first CSV format in the **CSV files to detect** list box in the [**File** page](../../dlg/properties/file/index) of Configuration Properties.

### \[JavaScript\]

```javascript
b = object.DetectCSV;
object.DetectCSV = b;
```

### \[VBScript\]

```vbscript
b = object.DetectCSV
object.DetectCSV = b
```

## Remarks

This property applies to the first CSV format defined in the [**CSV** page](../../dlg/customize/csv/index) of the **Customize** dialog box. By default, the first CSV format is **Comma-separated**.

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.File.DetectCSV = true;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 9.00 or later.
