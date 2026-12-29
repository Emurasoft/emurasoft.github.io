# SetAnchorPoint Method (Selection Object)

Sets the origin point of the selection.

### \[JavaScript\]

```javascript
document.selection.SetAnchorPoint( nFlags, xPos, yPos );
```

### \[VBScript\]

```vbscript
document.selection.SetAnchorPoint nFlags, xPos, yPos
```

## Parameters

`nFlags`

Specifies one of the following values:

|     |     |
| --- | --- |
| eePosView | Specifies by the column position and the line number in view. |
| eePosLogical | Specifies by the number of characters and lines from the previous newline characters (or the start of the document if the first line). |
| eePosLogicalA | Same as eePosLogical but counts a full-width character as 2. |
| eePosCellLogical | CSV cell unit in logical coordinates. |
| eePosCellView | CSV cell unit in view coordinates. |

`xPos`

Specifies the column number of the origin point of the selection.

`yPos`

Specifies the line number of the origin point of the selection.

## Examples

### \[JavaScript\]

The following example selects the text from the beginning of line 1 to the beginning of line 3.

```javascript
document.selection.SetActivePoint( eePosLogical, 1, 3 );
document.selection.SetAnchorPoint( eePosLogical, 1, 1 );
```

## Version

Supported on EmEditor Professional Version 4.03 or later.
