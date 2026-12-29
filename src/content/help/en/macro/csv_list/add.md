# Add Method (CsvList Collection)

Adds a CSV format to the end of the list.

### \[JavaScript\]

```javascript
list.Add( strName, strDelimiter );
```

### \[VBScript\]

```vbscript
list.Add strName, strDelimiter
```

## Parameters

`strName`

Specifies a name. The name must be 1 to 39 characters long.

`strDelimiter`

Specifies a delimiter. The delimiter must be 1 to 39 characters long.

## Remarks

The collection can contain up to 64 items.

The change is saved only when the collection is assigned to the [`CsvList` property](../editor/csv_list) of the Editor object.

## Examples

### \[JavaScript\]

The following example adds a CSV format that uses a vertical bar.

```javascript
csvs = editor.CsvList;
csvs.Add( "Vertical bar", "|" );
editor.CsvList = csvs;
```

## Version

Supported on EmEditor Professional Version 19.4 or later.
