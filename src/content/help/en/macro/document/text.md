# Text Property (Document Object)

Retrieves the document text. If the text is too long, the property fails. The maximum supported length, in UTF-16 characters, is 0x19fffffe when using V8; otherwise, it is 0x3ffffffe.

### \[JavaScript\]

```javascript
str = document.Text;
```

### \[VBScript\]

```vbscript
str = document.Text
```

## Examples

### \[JavaScript\]

The following example displays the number of words in the document.

```javascript
words = document.Text.match( /\S+/g );
alert( words ? words.length : 0 );
```

## Version

Supported on EmEditor Professional Version 26.3 or later.
