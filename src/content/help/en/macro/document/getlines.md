# GetLines Method (Document Object)

Retrieves the number of the lines in the document.

### \[JavaScript\]

```javascript
nLines = document.GetLines( [ nFlags ] );
```

### \[VBScript\]

```vbscript
nLines = document.GetLines( [ nFlags ] )
```

## Parameters

`nFlags`

Optional. You can specify the following value. If no value is specified, the logical coordinates are specified.

|     |     |
| --- | --- |
| eeGetLineView | Specifies coordinates in view. |

## Examples

### \[JavaScript\]

The following example displays the number of the lines, and the number of the lines on the screen when long lines are wrapped.

```javascript
alert( document.GetLines() + ", " + document.GetLines( eeGetLineView ) );
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
