# SetBookmark Method (Selection Object)

Sets a bookmark at the cursor position.

### \[JavaScript\]

```javascript
document.selection.SetBookmark();
```

### \[VBScript\]

```vbscript
document.selection.SetBookmark
```

## Examples

### \[JavaScript\]

The following example sets a bookmark on each line that contains "apple".

```javascript
for( y = 1; y <= document.GetLines(); y++ ) {
	if( document.GetLine( y ).indexOf( "apple" ) != -1 ) {
		document.selection.SetActivePoint( eePosLogical, 1, y );
		document.selection.SetBookmark();
	}
}
```

## Version

Supported on EmEditor Professional Version 4.00 or later.
