# Enabled Property (Filter Object)

Specifies whether this filter is on.

### \[JavaScript\]

```javascript
b = item.Enabled;
item.Enabled = b;
```

### \[VBScript\]

```vbscript
b = item.Enabled
item.Enabled = b
```

## Examples

### \[JavaScript\]

The following example turns off the first filter, and keeps it in the list.

```javascript
fs = document.filters;
fs.Item( 1 ).Enabled = false;
document.filters = fs;
```

## Version

Supported on EmEditor Professional Version 16.0 or later.
