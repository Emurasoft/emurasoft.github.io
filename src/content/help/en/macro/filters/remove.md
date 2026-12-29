# Remove Method (Filters Collection)

Removes a filter from the list.

### \[JavaScript\]

```javascript
list.Remove( Index );
```

### \[VBScript\]

```vbscript
list.Remove Index
```

## Parameters

`Index`

Specifies the index of the item as a one-based integer.

## Examples

### \[JavaScript\]

The following example removes the last filter.

```javascript
fs = document.filters;
if( fs.Count > 0 ) {
	fs.Remove( fs.Count );
	document.filters = fs;
}
```

## Version

Supported on EmEditor Professional Version 16.0 or later.
