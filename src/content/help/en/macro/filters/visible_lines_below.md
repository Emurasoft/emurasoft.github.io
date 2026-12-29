# VisibleLinesBelow Property (Filters Collection)

Specifies the number of visible lines below the matched lines.

### \[JavaScript\]

```javascript
n = list.VisibleLinesBelow;
list.VisibleLinesBelow = n;
```

### \[VBScript\]

```vbscript
n = list.VisibleLinesBelow
list.VisibleLinesBelow = n
```

## Notes

The value must be from 0 to 20.

## Examples

### \[JavaScript\]

The following example also shows the 2 lines below each matched line.

```javascript
fs = document.filters;
fs.VisibleLinesBelow = 2;
document.filters = fs;
```

## Version

Supported on EmEditor Professional Version 16.2 or later.
