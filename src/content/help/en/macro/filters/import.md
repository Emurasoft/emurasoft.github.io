# Import Method (Filters Collection)

Imports a TSV file to the collection.

## 

### \[JavaScript\]

```javascript
list.Import( strFileName[, bAppend ] );
```

### \[VBScript\]

```vbscript
list.Import strFileName[, bAppend ]
```

## Parameters

_strFileName_

Specifies the file name including the full path of the TSV file.

_bAppend_

Specifies whether the method imports a file and appends the filters to the existing filters. The False is assumed if omitted.

## Examples

### \[JavaScript\]

```javascript
var filters = document.filters;
filters.Import( "E:\\Test\\filter.tsv" );
document.filters = filters;
```

### \[VBScript\]

```vbscript
Set filters = document.filters
filters.Import "E:\\Test\\filter.tsv"
document.filters = filters
```

## Version

Supported on EmEditor Professional Version 16.0 or later.
