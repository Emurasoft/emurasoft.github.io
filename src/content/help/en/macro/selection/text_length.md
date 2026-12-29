# TextLength Property (Selection Object)

Retrieves the length of the selected text. If the length exceeds 0x7fffffff in UTF-16 characters, the property is truncated to that length.

### \[JavaScript\]

```javascript
len = document.selection.TextLength;
```

### \[VBScript\]

```vbscript
len = document.selection.TextLength
```

## Remarks

Newline characters are included. CR+LF counts as two characters.

## Examples

### \[JavaScript\]

The following example displays the number of the selected characters on the status bar.

```javascript
status = document.selection.TextLength + " characters";
```

## Version

Supported in EmEditor Professional Version 26.1 or later.
