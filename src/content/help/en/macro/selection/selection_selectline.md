# SelectLine Method (Selection Object)

Selects a line at the cursor.

### \[JavaScript\]

```javascript
document.selection.SelectLine();
```

### \[VBScript\]

```vbscript
document.selection.SelectLine
```

## Examples

### \[JavaScript\]

The following example changes the current line to lower case.

```javascript
document.selection.SelectLine();
document.selection.ChangeCase( eeCaseLowerCase );
```

## Version

Supported on EmEditor Professional Version 4.00 or later.
