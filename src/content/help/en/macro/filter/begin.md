# Begin Property (Filter Object)

Specifies the first character of the part of each line to search. The first character of a line is 1. If the value is 0, only the last characters of each line are searched, and [`End`](end) is their number plus 1. It is used only if the [`Column`](column) property is -1.

### \[JavaScript\]

```javascript
n = item.Begin;
item.Begin = n;
```

### \[VBScript\]

```vbscript
n = item.Begin
item.Begin = n
```

## Examples

### \[JavaScript\]

The following example shows only the lines that have "an" in the first 5 characters.

```javascript
fs = document.filters;
fs.Clear();
fs.Add( "an", true );
fs.Item( 1 ).Column = -1;
fs.Item( 1 ).Begin = 1;
fs.Item( 1 ).End = 6;
document.filters = fs;
```

## Version

Supported on EmEditor Professional Version 16.0 or later.
