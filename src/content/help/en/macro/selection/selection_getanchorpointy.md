# GetAnchorPointY Method (Selection Object)

Returns the line number of the origin point of the selection.

### \[JavaScript\]

```javascript
yPos = document.selection.GetAnchorPointY( nFlags );
```

### \[VBScript\]

```vbscript
yPos = document.selection.GetAnchorPointY( nFlags )
```

## Parameters

`nFlags`

Specifies one of the following values:

|     |     |
| --- | --- |
| eePosView | Returns the line number in view. |
| eePosLogical | Returns the logical line number, determined by the number of new lines from the start of the document. |
| eePosCellLogical | CSV cell unit in logical coordinates. |
| eePosCellView | CSV cell unit in view coordinates. |

## Examples

### \[JavaScript\]

The following example displays the number of the selected lines.

```javascript
s = document.selection;
n = Math.abs( s.GetActivePointY( eePosLogical ) - s.GetAnchorPointY( eePosLogical ) ) + 1;
alert( n );
```

## Version

Supported on EmEditor Professional Version 4.03 or later.
