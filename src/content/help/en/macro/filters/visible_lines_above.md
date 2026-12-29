# VisibleLinesAbove Property (Filters Collection)

Specifies the number of visible lines above the matched lines.

### \[JavaScript\]

```javascript
n = list.VisibleLinesAbove;
list.VisibleLinesAbove = n;
```

### \[VBScript\]

```vbscript
n = list.VisibleLinesAbove
list.VisibleLinesAbove = n
```

## Notes

The value must be from 0 to 20.

## Examples

### \[JavaScript\]

The following example shows the lines that contain "cherry", and one line above and below each of them.

```javascript
fs = document.filters;
fs.Clear();
fs.Add( "cherry", true );
fs.VisibleLinesAbove = 1;
fs.VisibleLinesBelow = 1;
document.filters = fs;
```

## Version

Supported on EmEditor Professional Version 16.2 or later.
