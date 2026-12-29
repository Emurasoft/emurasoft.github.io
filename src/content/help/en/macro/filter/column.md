# Column Property (Filter Object)

Specifies where to search: the number of a CSV column, 0 for the whole line, or -1 for the part between the [`Begin`](begin) and [`End`](end) properties.

### \[JavaScript\]

```javascript
n = item.Column;
item.Column = n;
```

### \[VBScript\]

```vbscript
n = item.Column
item.Column = n
```

## Examples

### \[JavaScript\]

The following example shows only the lines of a CSV document that have "Rome" in column 2.

```javascript
fs = document.filters;
fs.Clear();
fs.Add( "Rome", true );
fs.Item( 1 ).Column = 2;
document.filters = fs;
```

## Version

Supported on EmEditor Professional Version 16.0 or later.
