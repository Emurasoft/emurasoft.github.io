# GetColumns Method (Document Object)

Retrieves the number of columns in a CSV mode. If the document is not a CSV mode, this method returns 0.

### \[JavaScript\]

```javascript
n = document.GetColumns();
```

### \[VBScript\]

```vbscript
n = document.GetColumns()
```

## Examples

### \[JavaScript\]

The following example displays all the cells of line 2.

```javascript
str = "";
nColumns = document.GetColumns();
for( i = 1; i <= nColumns; i++ ) {
	str += document.GetCell( 2, i, eeCellIncludeNone ) + "\r\n";
}
alert( str );
```

## Version

Supported on EmEditor Professional Version 14.7 or later.
