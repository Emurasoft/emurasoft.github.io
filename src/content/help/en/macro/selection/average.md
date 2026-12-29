# Average Property (Selection Object)

Retrieves the average of the numbers contained in the selection. If all the numbers are integers, the average is an integer with the fractional part truncated. If the selection contains no numbers, 0 is returned.

### \[JavaScript\]

```javascript
v = document.selection.Average;
```

### \[VBScript\]

```vbscript
v = document.selection.Average
```

## Examples

### \[JavaScript\]

The following example displays the average of column 3.

```javascript
document.selection.SelectColumn( 3 );
alert( document.selection.Average );
```

## Version

Supported in EmEditor Professional Version 21.5 or later.
