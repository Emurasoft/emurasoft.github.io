# AllowDelimiter Property (Csv Object)

Specifies whether a cell in quotation marks can contain the delimiter. Corresponds to the **Allow delimiters in quotes** check box in the [**CSV** page](../../dlg/customize/csv/index) of the Customize dialog box.

### \[JavaScript\]

```javascript
b = object.AllowDelimiter;
object.AllowDelimiter = b;
```

### \[VBScript\]

```vbscript
b = object.AllowDelimiter
object.AllowDelimiter = b
```

## Examples

### \[JavaScript\]

The following example changes this setting of the first CSV format.

```javascript
csvs = editor.CsvList;
csvs.Item( 1 ).AllowDelimiter = true;
editor.CsvList = csvs;
```

## Version

Supported on EmEditor Professional Version 19.4 or later.
