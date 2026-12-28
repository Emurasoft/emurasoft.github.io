# DiscardUndo Property (Window Object)

Returns or sets whether EmEditor discards undo information to improve the speed of replace, insert or delete.

### \[JavaScript\]

```javascript
b = DiscardUndo;
DiscardUndo = b;
```

### \[VBScript\]

```vbscript
b = DiscardUndo
DiscardUndo = b
```

## Remarks

This property is set to false when the macro ends. An error occurs if the Window object is not the EmEditor window.

## Examples

### \[JavaScript\]

The following example replaces strings in a very large file without keeping the information for Undo.

```javascript
DiscardUndo = true;
document.selection.Replace( "apple", "orange", eeReplaceAll );
DiscardUndo = false;
```

## Version

Supported on EmEditor Professional Version 14.4 or later.
