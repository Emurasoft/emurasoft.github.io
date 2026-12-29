# Title Property (Csv Object)

Specifies the text of the toolbar button of the format. Corresponds to the **Toolbar button title** text box in the [**CSV** page](../../dlg/customize/csv/index) of the Customize dialog box. The title must be 1 to 39 characters long.

### \[JavaScript\]

```javascript
s = object.Title;
object.Title = s;
```

### \[VBScript\]

```vbscript
s = object.Title
object.Title = s
```

## Examples

### \[JavaScript\]

The following example changes this setting of the first CSV format.

```javascript
csvs = editor.CsvList;
csvs.Item( 1 ).Title = "CSV";
editor.CsvList = csvs;
```

## Version

Supported on EmEditor Professional Version 19.4 or later.
