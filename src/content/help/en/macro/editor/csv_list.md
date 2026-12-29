# CsvList Property (Editor Object)

Retrieves or sets the [`CsvList` Collection](../csv_list/index).

### \[JavaScript\]

```javascript
csvs = editor.CsvList;
editor.CsvList = csvs;
```

### \[VBScript\]

```vbscript
Set csvs = editor.CsvList
editor.CsvList = csvs
```

## Remarks

The object to set must be a CsvList collection retrieved from this property. If another object is specified, an error occurs.

## Examples

### \[JavaScript\]

The following example displays the number of the CSV formats.

```javascript
alert( editor.CsvList.Count );
```

## Version

Supported on EmEditor Professional Version 19.4 or later.
