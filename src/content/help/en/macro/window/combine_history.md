# CombineHistory Property (Window Object)

Returns or sets whether the undo/redo history is combined.

### \[JavaScript\]

```javascript
b = CombineHistory;
CombineHistory = b;
```

### \[VBScript\]

```vbscript
b = CombineHistory
CombineHistory = b
```

## Remarks

This property is set to false when the macro ends. An error occurs if the Window object is not the EmEditor window.

## Examples

### \[JavaScript\]

```javascript
CombineHistory = true;
document.writeln( "ABC" );
document.writeln( "DEF" );
CombineHistory = false;
```

### \[VBScript\]

```vbscript
CombineHistory = True
document.writeln "ABC"
document.writeln "DEF"
CombineHistory = False
```

## Version

Supported on EmEditor Professional Version 15.5 or later.
