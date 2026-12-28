# filters Property (Editor Object)

Retrieves the [Filters Collection](../filters/index).

### \[JavaScript\]

```javascript
f = editor.filters;
```

### \[VBScript\]

```vbscript
Set f = editor.filters
```

## Examples

### \[JavaScript\]

The following example replaces two strings at once.

```javascript
fs = editor.filters;
fs.AddReplace( "apple", "orange", eeFindReplaceCase );
fs.AddReplace( "banana", "lemon", eeFindReplaceCase );
document.selection.BatchReplace( fs, eeReplaceAll );
```

## Version

Supported on EmEditor Professional Version 19.9 or later.
