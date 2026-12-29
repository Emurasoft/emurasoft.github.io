# NarrowingBottom Property (Document Object)

Retrieves or sets the bottom position (y-axis) of the narrowing (editable area). Setting this variable to -1 disables narrowing. The value is the zero-based line number of the line that follows the last line of the narrowing. For instance, 10 means the narrowing ends with the 10th line of the document.

### \[JavaScript\]

```javascript
n = document.NarrowingBottom;
document.NarrowingBottom = n;
```

### \[VBScript\]

```vbscript
n = document.NarrowingBottom
document.NarrowingBottom = n
```

## Examples

### \[JavaScript\]

The following example allows editing only of the first two lines.

```javascript
document.NarrowingTop = 0;
document.NarrowingBottom = 2;
```

## Version

Supported on EmEditor Professional Version 14.6 or later.
