# GetLine Method (Document Object)

Retrieves the text on the specified line.

### \[JavaScript\]

```javascript
str = document.GetLine( yLine [, nFlags ] );
```

### \[VBScript\]

```vbscript
str = document.GetLine( yLine [, nFlags ] )
```

## Parameters

`yLine`

Specifies the one-based line number of the text to retrieve.

`nFlags`

Optional. You can specify a combination of the following values. If no value is specified, the logical coordinates without return codes are specified.

|     |     |
| --- | --- |
| eeGetLineView | Specifies coordinates in view. |
| eeGetLineWithNewLines | Adds return codes to the text. |

## Examples

### \[JavaScript\]

The following example displays the first three lines.

```javascript
str = "";
nLines = document.GetLines();
for( y = 1; y <= nLines && y <= 3; y++ ) {
	str += document.GetLine( y ) + "\r\n";
}
alert( str );
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
