# Sum Property (Selection Object)

Retrieves the sum of the numbers contained in the selection.

### \[JavaScript\]

```javascript
v = document.selection.Sum;
```

### \[VBScript\]

```vbscript
v = document.selection.Sum
```

## Examples

### \[JavaScript\]

The following example displays the total and the average of column 3.

```javascript
document.selection.SelectColumn( 3 );
alert( document.selection.Sum + " / " + document.selection.Average );
```

## Version

Supported in EmEditor Professional Version 21.5 or later.
