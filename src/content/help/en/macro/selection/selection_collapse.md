# Collapse Method (Selection Object)

Collapses the selection to the active point.

### \[JavaScript\]

```javascript
document.selection.Collapse();
```

### \[VBScript\]

```vbscript
document.selection.Collapse
```

## Examples

### \[JavaScript\]

The following example selects a word, reads it, and cancels the selection.

```javascript
document.selection.SelectWord();
str = document.selection.Text;
document.selection.Collapse();
```

## Version

Supported on EmEditor Professional Version 4.00 or later.
