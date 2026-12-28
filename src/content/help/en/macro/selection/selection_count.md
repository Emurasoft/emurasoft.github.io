# Count Property (Selection Object)

Retrieves the number of selections in the current document. This property
always returns 0 if it is not in the multiple selection mode even if a normal
selection exists.

### \[JavaScript\]

```javascript
NumOfSelections = document.selection.Count;
```

### \[VBScript\]

```vbscript
NumOfSelections = document.selection.Count
```

## Examples

### \[JavaScript\]

The following example selects all "apple", and displays the line number of each selection.

```javascript
document.selection.Find( "apple", eeFindSelectAll );
str = "";
for( i = 1; i <= document.selection.Count; i++ ) {
	str += document.selection.GetTopPointY( eePosLogical, i ) + "\r\n";
}
alert( str );
```

## Version

Supported in EmEditor Professional Version 13 or later.
