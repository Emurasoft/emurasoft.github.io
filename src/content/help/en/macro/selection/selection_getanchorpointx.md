# GetAnchorPointX Method (Selection Object)

Returns the column number of the origin point of the selection.

### \[JavaScript\]

```javascript
xPos = document.selection.GetAnchorPointX( nFlags );
```

### \[VBScript\]

```vbscript
xPos = document.selection.GetAnchorPointX( nFlags )
```

## Parameters

`nFlags`

Specifies one of the following values:

|     |     |
| --- | --- |
| eePosView | Returns the column position. |
| eePosLogical | Returns the number of characters from the previous newline characters (or the start of the document if the first line). |
| eePosLogicalA | Same as eePosLogical but counts a full-width character as 2. |
| eePosCell | CSV cell unit. |

## Examples

### \[JavaScript\]

The following example displays where the selection starts and ends. The anchor point is where you started to select.

```javascript
s = document.selection;
alert( "From " + s.GetAnchorPointX( eePosLogical ) + " to " + s.GetActivePointX( eePosLogical ) );
```

## Version

Supported on EmEditor Professional Version 4.03 or later.
