# selection Property (Document Object)

Retrieves the [Selection Object](../selection/index).

### \[JavaScript\]

```javascript
sel = document.selection;
```

### \[VBScript\]

```vbscript
Set sel = document.selection
```

## Examples

### \[JavaScript\]

The following example selects the current line, and displays its text.

```javascript
sel = document.selection;
sel.SelectLine();
alert( sel.Text );
```

## Version

Supported on EmEditor Professional Version 4.00 or later.
