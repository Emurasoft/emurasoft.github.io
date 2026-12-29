# Insert Method (CsvList Collection)

Inserts a copy of a CSV format at the specified position of the list.

### \[JavaScript\]

```javascript
list.Insert( Index, obj );
```

### \[VBScript\]

```vbscript
list.Insert Index, obj
```

## Parameters

`Index`

Specifies the index of the item as a one-based integer. Specify 1 to insert the item at the top, or `Count` + 1 to add it at the end.

`obj`

Specifies a [`Csv` object](../csv/index). A copy of the object is inserted. If another object is specified, an error occurs.

## Examples

### \[JavaScript\]

The following example adds a copy of the first CSV format at the end of the list, and changes its name.

```javascript
csvs = editor.CsvList;
csvs.Insert( csvs.Count + 1, csvs.Item( 1 ) );
csvs.Item( csvs.Count ).Name = "My format";
editor.CsvList = csvs;
```

## Version

Supported on EmEditor Professional Version 19.4 or later.
