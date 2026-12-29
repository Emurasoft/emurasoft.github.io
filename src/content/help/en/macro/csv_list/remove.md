# Remove Method (CsvList Collection)

Removes a CSV format from the list.

### \[JavaScript\]

```javascript
list.Remove( Index );
```

### \[VBScript\]

```vbscript
list.Remove Index
```

## Parameters

`Index`

Specifies the index of the item as a one-based integer.

## Remarks

The change is saved only when the collection is assigned to the [`CsvList` property](../editor/csv_list) of the Editor object.

## Examples

### \[JavaScript\]

The following example removes the last CSV format.

```javascript
csvs = editor.CsvList;
csvs.Remove( csvs.Count );
editor.CsvList = csvs;
```

## Version

Supported on EmEditor Professional Version 19.4 or later.
