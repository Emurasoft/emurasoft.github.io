# Escape Property (Csv Object)

Specifies whether a backslash before a delimiter makes it a normal character. Corresponds to the **Use an escape character** check box in the [**CSV** page](../../dlg/customize/csv/index) of the Customize dialog box.

### \[JavaScript\]

```javascript
b = object.Escape;
object.Escape = b;
```

### \[VBScript\]

```vbscript
b = object.Escape
object.Escape = b
```

## Examples

### \[JavaScript\]

The following example changes this setting of the first CSV format.

```javascript
csvs = editor.CsvList;
csvs.Item( 1 ).Escape = true;
editor.CsvList = csvs;
```

## Version

Supported on EmEditor Professional Version 19.4 or later.
