# NextBookmark Method (Selection Object)

Moves to the next bookmark in the document.

### \[JavaScript\]

```javascript
bFound = document.selection.NextBookmark();
```

### \[VBScript\]

```vbscript
bFound = document.selection.NextBookmark
```

## Return Values

Returns true if the next bookmark is found, or false if not.

## Examples

### \[JavaScript\]

The following example goes to the next bookmark, or displays a message if there is none.

```javascript
if( !document.selection.NextBookmark() ) {
	alert( "No more bookmarks" );
}
```

## Version

Supported on EmEditor Professional Version 4.00 or later.
