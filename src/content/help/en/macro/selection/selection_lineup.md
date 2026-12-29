# LineUp Method (Selection Object)

Moves the cursor up a specified number of lines.

### \[JavaScript\]

```javascript
document.selection.LineUp( [ bExtend [, nCount ] ] );
```

### \[VBScript\]

```vbscript
document.selection.LineUp [ bExtend [, nCount ] ]
```

## Parameters

`bExtend`

Optional. Specifies whether the moved text is collapsed or not. The default
is false and the moved text is collapsed.

`nCount`

Optional. Specifies the number of lines to move up. The default is 1. If
negative, the method acts like the [**LineDown** Method](selection_linedown). If 0, the method acts like 1.

## Examples

### \[JavaScript\]

The following example moves the cursor to the line above.

```javascript
document.selection.EndOfDocument();
document.selection.LineUp();
```

## Version

Supported on EmEditor Professional Version 4.00 or later.
