# PreviousBookmark Method (Selection Object)

Moves to the previous bookmark in the document.

### \[JavaScript\]

```javascript
bFound = document.selection.PreviousBookmark();
```

### \[VBScript\]

```vbscript
bFound = document.selection.PreviousBookmark
```

## Return Values

Returns true if the previous bookmark is found, or false if not.

## Examples

### \[JavaScript\]

The following example goes to the previous bookmark, or to the last bookmark if there is none above.

```javascript
if( !document.selection.PreviousBookmark() ) {
	document.selection.EndOfDocument();
	document.selection.PreviousBookmark();
}
```

## Version

Supported on EmEditor Professional Version 4.00 or later.
