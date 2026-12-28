# NarrowingTop Property (Document Object)

Retrieves or sets the top position (y-axis) of the narrowing (editable area). Setting this variable to -1 disables narrowing. The value is the zero-based line number of the first line of the narrowing, so the first line of the document is 0.

### \[JavaScript\]

```javascript
n = document.NarrowingTop;
document.NarrowingTop = n;
```

### \[VBScript\]

```vbscript
n = document.NarrowingTop
document.NarrowingTop = n
```

## Examples

### \[JavaScript\]

The following example allows editing only from line 2 through line 3.

```javascript
document.NarrowingTop = 1;
document.NarrowingBottom = 3;
```

## Version

Supported on EmEditor Professional Version 14.6 or later.
