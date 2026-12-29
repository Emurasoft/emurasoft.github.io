# LinesCell Property (Csv Object)

Specifies how many newline characters a cell can contain. It is used only if the [`AllowNL`](allow_nl) property is true. Corresponds to the **Max newlines in a cell** text box in the [**CSV** page](../../dlg/customize/csv/index) of the Customize dialog box. The value must be from 1 to 10,000,000.

### \[JavaScript\]

```javascript
n = object.LinesCell;
object.LinesCell = n;
```

### \[VBScript\]

```vbscript
n = object.LinesCell
object.LinesCell = n
```

## Examples

### \[JavaScript\]

The following example changes this setting of the first CSV format.

```javascript
csvs = editor.CsvList;
csvs.Item( 1 ).LinesCell = 100;
editor.CsvList = csvs;
```

## Version

Supported on EmEditor Professional Version 19.4 or later.
