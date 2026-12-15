# Export Method (Filters Collection)

Exports the collection to a TSV file.

### \[JavaScript\]

```javascript
list.Export( strFileName );
```

### \[VBScript\]

```vbscript
list.Export strFileName
```

## Parameters

`strFileName`

Specifies the file name including the full path of the TSV file.

## Notes

The file includes the Enabled, Value, Column, Flags, Begin, and End properties of each filter. The ExFlags and Replace properties are not exported. An error occurs if the collection is empty.

## Examples

### \[JavaScript\]

```javascript
var filters = document.filters;
if( filters.Count > 0 ) {
filters.Export( "E:\\Test\\filter.tsv" );
}
```

### \[VBScript\]

```vbscript
Set filters = document.filters
If filters.Count > 0 Then
filters.Export "E:\Test\filter.tsv"
End If
```

## Version

Supported on EmEditor Professional Version 16.0 or later.
