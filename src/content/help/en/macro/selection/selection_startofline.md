# StartOfLine Method (Selection Object)

Moves the cursor to the start of the line.

### \[JavaScript\]

```javascript
document.selection.StartOfLine( [ bExtend [, nFlags ] ]
);
```

### \[VBScript\]

```vbscript
document.selection.StartOfLine [ bExtend [, nFlags ] ]
```

## Parameters

`bExtend`

Optional. Specifies whether the moved text is collapsed or not. The default
is false and the moved text is collapsed.

`nFlags`

Specifies a combination of the following values:

|     |     |
| --- | --- |
| eeLineView | Specifies display lines. |
| eeLineLogical | Specifies logical lines. |
| eeLineHomeText | Moves to the beginning of text except spaces. |

## Examples

### \[JavaScript\]

The following example inserts "// " before the text of the current line.

```javascript
document.selection.StartOfLine( false, eeLineLogical | eeLineHomeText );
document.selection.Text = "// ";
```

## Version

Supported on EmEditor Professional Version 4.00 or later.
