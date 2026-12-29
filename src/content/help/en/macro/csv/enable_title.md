# EnableTitle Property (Csv Object)

Specifies whether the toolbar button of the format shows the text of the [`Title`](title) property. Corresponds to the **Toolbar button title** check box in the [**CSV** page](../../dlg/customize/csv/index) of the Customize dialog box.

### \[JavaScript\]

```javascript
b = object.EnableTitle;
object.EnableTitle = b;
```

### \[VBScript\]

```vbscript
b = object.EnableTitle
object.EnableTitle = b
```

## Examples

### \[JavaScript\]

The following example changes this setting of the first CSV format.

```javascript
csvs = editor.CsvList;
csvs.Item( 1 ).EnableTitle = true;
editor.CsvList = csvs;
```

## Version

Supported on EmEditor Professional Version 19.4 or later.
