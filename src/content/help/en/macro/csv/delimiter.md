# Delimiter Property (Csv Object)

Retrieves or sets the delimiter for the current Csv object. The delimiter must be 1 to 39 characters long.

### \[JavaScript\]

```javascript
s = object.Delimiter;
object.Delimiter = s;
```

### \[VBScript\]

```vbscript
s = object.Delimiter
object.Delimiter = s
```

## Examples

### \[JavaScript\]

The following example lists the names and the separators of all CSV formats in the Output Bar.

```javascript
OutputBar.Visible = true;
csvs = editor.CsvList;
for( i = 1; i <= csvs.Count; i++ ) {
	OutputBar.writeln( csvs.Item( i ).Name + ": " + csvs.Item( i ).Delimiter );
}
```

## Version

Supported on EmEditor Professional Version 15.2 or later.
