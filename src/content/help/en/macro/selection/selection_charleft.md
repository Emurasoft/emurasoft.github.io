# CharLeft Method (Selection Object)

Moves the cursor the specified number of characters to the left.

### \[JavaScript\]

```javascript
document.selection.CharLeft( [ bExtend [, nCount ] ] );
```

### \[VBScript\]

```vbscript
document.selection.CharLeft [ bExtend [, nCount ] ]
```

## Parameters

`bExtend`

Optional. Specifies whether the moved text is collapsed or not. The default
is false and the moved text is collapsed.

`nCount`

Optional. Specifies the number of characters to move to the left. The default
is 1. If negative, the method acts like the [**CharRight** Method](selection_charright). If 0, the method acts like 1.

## Examples

### \[JavaScript\]

The following example moves the cursor three characters to the left.

```javascript
document.selection.EndOfLine();
document.selection.CharLeft( false, 3 );
```

## Version

Supported on EmEditor Professional Version 4.00 or later.
