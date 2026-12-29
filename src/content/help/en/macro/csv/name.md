# Name Property (Csv Object)

Retrieves or sets the name for the current Csv object. The name must be 1 to 39 characters long.

### \[JavaScript\]

```javascript
s = object.Name;
object.Name = s;
```

### \[VBScript\]

```vbscript
s = object.Name
object.Name = s
```

## Examples

### \[JavaScript\]

The following example displays the name of the CSV format of the current document.

```javascript
if( document.GetColumns() == 0 ) {
	alert( "Not in a CSV mode" );
}
else {
	alert( document.Csv.Name );
}
```

## Version

Supported on EmEditor Professional Version 15.2 or later.
