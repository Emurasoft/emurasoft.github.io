# LineUp Method (Selection Object)

Moves the cursor up a specified number of lines.

## 

### \[JavaScript\]

```javascript
document.selection.LineUp( [ bExtend [, nCount ] ] );
```

### \[VBScript\]

```vbscript
document.selection.LineUp [ bExtend [, nCount ] ]
```

## Parameters

_bExtend_

Optional. Specifies whether the moved text is collapsed or not. The default
is false and the moved text is collapsed.

_nCount_

Optional. Specifies the number of lines to move up. The default is 1. If
negative, the method acts like the [**LineDown** Method](selection_linedown). If 0, the method acts like 1.

## Version

Supported on EmEditor Professional Version 4.00 or later.
