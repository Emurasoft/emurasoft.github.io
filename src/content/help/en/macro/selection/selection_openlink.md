# OpenLink Method (Selection Object)

Opens the hyperlink at the cursor.

### \[JavaScript\]

```javascript
document.selection.OpenLink();
```

### \[VBScript\]

```vbscript
document.selection.OpenLink
```

## Examples

### \[JavaScript\]

The following example goes to the first web address in the document, and opens it.

```javascript
document.selection.StartOfDocument();
if( document.selection.Find( "https://", eeFindNext | eeFindReplaceQuiet ) ) {
	document.selection.OpenLink();
}
```

## Version

Supported on EmEditor Professional Version 4.00 or later.
