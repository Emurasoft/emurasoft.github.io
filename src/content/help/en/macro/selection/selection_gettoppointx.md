# GetTopPointX Method (Selection Object)

Returns the column number of the top of the selection.

### \[JavaScript\]

```javascript
xPos = document.selection.GetTopPointX( nFlags [, iSel ] );
```

### \[VBScript\]

```vbscript
xPos = document.selection.GetTopPointX( nFlags [, iSel ] )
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

`iSel`

Optional. Specifies the one-based index of the selection. If 0 is specified
or omitted, the normal selection is specified. If 1 or larger is specified, the `nFlags` parameter must be eePosLogical.

## Examples

### \[JavaScript\]

The following example inserts "[" and "]" around the selected text. The end comes first, because the first character moves the rest of the line.

```javascript
s = document.selection;
x1 = s.GetTopPointX( eePosLogical );
y1 = s.GetTopPointY( eePosLogical );
x2 = s.GetBottomPointX( eePosLogical );
y2 = s.GetBottomPointY( eePosLogical );
s.SetActivePoint( eePosLogical, x2, y2 );
document.write( "]" );
s.SetActivePoint( eePosLogical, x1, y1 );
document.write( "[" );
```

## Version

Supported in EmEditor Professional Version 4.00 or later.
