# Heading Property (Csv Object)

Specifies how many lines at the top are column headings. Corresponds to the **Column headings** text box in the [**CSV** page](../../dlg/customize/csv/index) of the Customize dialog box. The value must be from 0 to 8.

### \[JavaScript\]

```javascript
n = object.Heading;
object.Heading = n;
```

### \[VBScript\]

```vbscript
n = object.Heading
object.Heading = n
```

## Examples

### \[JavaScript\]

The following example changes this setting of the first CSV format.

```javascript
csvs = editor.CsvList;
csvs.Item( 1 ).Heading = 1;
editor.CsvList = csvs;
```

## Version

Supported on EmEditor Professional Version 19.4 or later.
