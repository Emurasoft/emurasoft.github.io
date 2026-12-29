# AllowNL Property (Csv Object)

Specifies whether a cell in quotation marks can contain newline characters. Corresponds to the **Allow newlines in quotes** check box in the [**CSV** page](../../dlg/customize/csv/index) of the Customize dialog box.

### \[JavaScript\]

```javascript
b = object.AllowNL;
object.AllowNL = b;
```

### \[VBScript\]

```vbscript
b = object.AllowNL
object.AllowNL = b
```

## Examples

### \[JavaScript\]

The following example changes this setting of the first CSV format.

```javascript
csvs = editor.CsvList;
csvs.Item( 1 ).AllowNL = true;
editor.CsvList = csvs;
```

## Version

Supported on EmEditor Professional Version 19.4 or later.
