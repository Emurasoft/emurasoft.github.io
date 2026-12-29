# Reset Method (CsvList Collection)

Returns the list of CSV formats to the default.

### \[JavaScript\]

```javascript
list.Reset();
```

### \[VBScript\]

```vbscript
list.Reset
```

## Remarks

The change is saved only when the collection is assigned to the [`CsvList` property](../editor/csv_list) of the Editor object.

## Examples

### \[JavaScript\]

The following example returns the CSV formats of EmEditor to the default.

```javascript
csvs = editor.CsvList;
csvs.Reset();
editor.CsvList = csvs;
```

## Version

Supported on EmEditor Professional Version 19.4 or later.
