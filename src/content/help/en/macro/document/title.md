# Title Property (Document Object)

Retrieves or sets the title of the document. The title may contain long and short titles separated by a linefeed (\\n or Chr(10)).

## 

### \[JavaScript\]

```javascript
strTitle = document.Title;
document.Title = strTitle;
```

### \[VBScript\]

```vbscript
strTitle = document.Title
document.Title = strTitle
```

## Examples

### \[JavaScript\]

```javascript
document.Title = "This is a long title.\nShort title";
```

### \[VBScript\]

```vbscript
document.Title = "This is a long title." & Chr(10) & "Short title"
```

## Version

Supported on EmEditor Professional Version 21.8 or later.
