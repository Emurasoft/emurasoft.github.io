# write Method (OutputBar Object)

Appends a string to the Output Bar.

### \[JavaScript\]

```javascript
OutputBar.write( str );
```

### \[VBScript\]

```vbscript
OutputBar.write str
```

## Parameters

`str`

Specifies the string to be appended.

## Examples

### \[JavaScript\]

The following example writes three words in one line of the Output Bar.

```javascript
OutputBar.Visible = true;
OutputBar.write( "one " );
OutputBar.write( "two " );
OutputBar.write( "three\r\n" );
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
