# writeln Method (OutputBar Object)

Appends a string and a newline character to the Output Bar.

### \[JavaScript\]

```javascript
OutputBar.writeln( str );
```

### \[VBScript\]

```vbscript
OutputBar.writeln str
```

## Parameters

`str`

Specifies the string to be appended.

## Examples

### \[JavaScript\]

The following example writes the lines that contain "apple" with their line numbers.

```javascript
OutputBar.Visible = true;
OutputBar.Clear();
for( y = 1; y <= document.GetLines(); y++ ) {
	if( document.GetLine( y ).indexOf( "apple" ) >= 0 ) {
		OutputBar.writeln( y + ": " + document.GetLine( y ) );
	}
}
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
