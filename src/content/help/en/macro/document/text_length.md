# TextLength Property (Document Object)

Retrieves the length of the document text. If the document contains more than 0x7fffffff UTF-16 characters, the property is truncated to that length.

### \[JavaScript\]

```javascript
len = document.TextLength;
```

### \[VBScript\]

```vbscript
len = document.TextLength
```

## Remarks

Newline characters are included. CR+LF counts as two characters.

## Examples

### \[JavaScript\]

The following example displays the number of the characters in the document.

```javascript
alert( document.TextLength );
```

## Version

Supported on EmEditor Professional Version 26.3 or later.
