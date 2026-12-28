# IsEmpty Property (Selection Object)

Indicates whether the anchor point is equal to the active point.

### \[JavaScript\]

```javascript
bEmpty = document.selection.IsEmpty;
```

### \[VBScript\]

```vbscript
bEmpty = document.selection.IsEmpty
```

## Examples

### \[JavaScript\]

The following example selects the word at the cursor if nothing is selected.

```javascript
if( document.selection.IsEmpty ) {
	document.selection.SelectWord();
}
```

## Version

Supported on EmEditor Professional Version 4.00 or later.
