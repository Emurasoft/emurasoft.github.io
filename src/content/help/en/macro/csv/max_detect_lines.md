# MaxDetectLines Property (Csv Object)

Specifies how many lines EmEditor checks when it checks whether a file has this format. Corresponds to the **Max lines to detect** text box in the [**CSV** page](../../dlg/customize/csv/index) of the Customize dialog box. The value must be 1 or greater.

### \[JavaScript\]

```javascript
n = object.MaxDetectLines;
object.MaxDetectLines = n;
```

### \[VBScript\]

```vbscript
n = object.MaxDetectLines
object.MaxDetectLines = n
```

## Examples

### \[JavaScript\]

The following example changes this setting of the first CSV format.

```javascript
csvs = editor.CsvList;
csvs.Item( 1 ).MaxDetectLines = 50;
editor.CsvList = csvs;
```

## Version

Supported on EmEditor Professional Version 19.4 or later.
