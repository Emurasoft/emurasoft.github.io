# FirstDetectLine Property (Csv Object)

Specifies the first line that EmEditor checks when it checks whether a file has this format. Corresponds to the **First line to detect** text box in the [**CSV** page](../../dlg/customize/csv/index) of the Customize dialog box. The value is a one-based line number from 1 to 100.

### \[JavaScript\]

```javascript
n = object.FirstDetectLine;
object.FirstDetectLine = n;
```

### \[VBScript\]

```vbscript
n = object.FirstDetectLine
object.FirstDetectLine = n
```

## Examples

### \[JavaScript\]

The following example changes this setting of the first CSV format.

```javascript
csvs = editor.CsvList;
csvs.Item( 1 ).FirstDetectLine = 3;
editor.CsvList = csvs;
```

## Version

Supported on EmEditor Professional Version 19.4 or later.
