# GetActivePointY Method (Selection Object)

Returns the line number of the cursor position.

### \[JavaScript\]

```javascript
yPos = document.selection.GetActivePointY( nFlags [, iSel ] );
```

### \[VBScript\]

```vbscript
yPos = document.selection.GetActivePointY( nFlags [, iSel ] )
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

`iSel`

Optional. Specifies the one-based index of the selection. If 0 is specified
or omitted, the normal selection is specified. If 1 or larger is specified, the `nFlags` parameter must be eePosLogical.

## Examples

### \[JavaScript\]

The following example displays the line number and the column number of the cursor.

```javascript
y = document.selection.GetActivePointY( eePosLogical );
x = document.selection.GetActivePointX( eePosLogical );
alert( y + ", " + x );
```

## Version

Supported on EmEditor Professional Version 4.00 or later.
