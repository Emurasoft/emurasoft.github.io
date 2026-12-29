# WordRight Method (Selection Object)

Moves the cursor the specified number of words to the right.

### \[JavaScript\]

```javascript
document.selection.WordRight( [ bExtend [, nCount ] ] );
```

### \[VBScript\]

```vbscript
document.selection.WordRight [ bExtend [, nCount ] ]
```

## Parameters

`bExtend`

Optional. Specifies whether the moved text is collapsed or not. The default
is false and the moved text is collapsed.

`nCount`

Optional. Specifies the number of words to move to the right. The
default is 1. If negative, the method acts like the
[**WordLeft** Method](selection_wordleft). If 0, the method acts like 1.

## Examples

### \[JavaScript\]

The following example deletes the word to the right of the cursor.

```javascript
document.selection.WordRight( true );
document.selection.Delete();
```

## Version

Supported on EmEditor Professional Version 4.00 or later.
