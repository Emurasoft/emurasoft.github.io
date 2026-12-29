# MinDetectDelimiter Property (Csv Object)

Specifies how many delimiters each line must have at least, so that EmEditor detects the format. Corresponds to the **Min delimiters to detect** text box in the [**CSV** page](../../dlg/customize/csv/index) of the Customize dialog box. The value must be from 1 to 255.

### \[JavaScript\]

```javascript
n = object.MinDetectDelimiter;
object.MinDetectDelimiter = n;
```

### \[VBScript\]

```vbscript
n = object.MinDetectDelimiter
object.MinDetectDelimiter = n
```

## Examples

### \[JavaScript\]

The following example changes this setting of the first CSV format.

```javascript
csvs = editor.CsvList;
csvs.Item( 1 ).MinDetectDelimiter = 2;
editor.CsvList = csvs;
```

## Version

Supported on EmEditor Professional Version 19.4 or later.
