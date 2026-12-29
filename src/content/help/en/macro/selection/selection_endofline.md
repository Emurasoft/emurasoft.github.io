# EndOfLine Method (Selection Object)

Moves the cursor to the end of the current line.

### \[JavaScript\]

```javascript
document.selection.EndOfLine( [ bExtend [, nFlags ] ] );
```

### \[VBScript\]

```vbscript
document.selection.EndOfLine [ bExtend [, nFlags ] ]
```

## Parameters

`bExtend`

Optional. Specifies whether the moved text is collapsed or not. The default
is false and the moved text is collapsed.

`nFlags`

Optional. Specifies a combination of the following values:

|     |     |
| --- | --- |
| eeLineView | Specifies the view line. |
| eeLineLogical | Specifies the logical line. |

## Examples

### \[JavaScript\]

The following example adds a comma at the end of the current line.

```javascript
document.selection.EndOfLine( false, eeLineLogical );
document.selection.Text = ",";
```

## Version

Supported on EmEditor Professional Version 4.00 or later.
