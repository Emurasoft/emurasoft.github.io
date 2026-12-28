# filters Property (Document Object)

Retrieves or sets the [`Filters` Collection](../filters/index).

### \[JavaScript\]

```javascript
fs = document.filters;
document.filters = fs;
```

### \[VBScript\]

```vbscript
Set fs = document.filters
document.filters = fs
```

## Examples

### \[JavaScript\]

The following example shows only the lines that contain "apple" but not "10".

```javascript
fs = document.filters;
fs.Clear();
fs.Add( "apple", true );
fs.Add( "10", true, 0, eeFindNegative );
document.filters = fs;
```

## Version

Supported on EmEditor Professional Version 16.0 or later.
