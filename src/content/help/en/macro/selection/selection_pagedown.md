# PageDown Method (Selection Object)

Moves the cursor the specified number of pages down in the document.

### \[JavaScript\]

```javascript
document.selection.PageDown( [ bExtend [, nCount ] ] );
```

### \[VBScript\]

```vbscript
document.selection.PageDown [ bExtend [, nCount ] ]
```

## Parameters

`bExtend`

Optional. Specifies whether the moved text is collapsed or not. The default
is false and the moved text is collapsed.

`nCount`

Optional. Specifies the number of pages to move down. The default is 1. If
negative, the method acts like the [**PageUp** Method](selection_pageup). If 0, the method acts like 1.

## Examples

### \[JavaScript\]

The following example moves the cursor 2 pages down.

```javascript
document.selection.PageDown( false, 2 );
```

## Version

Supported on EmEditor Professional Version 4.00 or later.
