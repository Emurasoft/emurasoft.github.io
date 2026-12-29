# SelectAll Method (Selection Object)

Selects the entire document.

### \[JavaScript\]

```javascript
document.selection.SelectAll();
```

### \[VBScript\]

```vbscript
document.selection.SelectAll
```

## Examples

### \[JavaScript\]

The following example displays the number of the characters in the document, without the newline characters.

```javascript
document.selection.SelectAll();
str = document.selection.Text.replace( /[\r\n]/g, "" );
document.selection.Collapse();
alert( str.length );
```

## Version

Supported on EmEditor Professional Version 4.00 or later.
