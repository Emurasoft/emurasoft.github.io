# RowHeading Property (Csv Object)

Specifies how many columns at the left are row headings. Corresponds to the **Row headings** text box in the [**CSV** page](../../dlg/customize/csv/index) of the Customize dialog box. The value must be from 0 to 8.

### \[JavaScript\]

```javascript
n = object.RowHeading;
object.RowHeading = n;
```

### \[VBScript\]

```vbscript
n = object.RowHeading
object.RowHeading = n
```

## Examples

### \[JavaScript\]

The following example changes this setting of the first CSV format.

```javascript
csvs = editor.CsvList;
csvs.Item( 1 ).RowHeading = 1;
editor.CsvList = csvs;
```

## Version

Supported on EmEditor Professional Version 22.0 or later.
