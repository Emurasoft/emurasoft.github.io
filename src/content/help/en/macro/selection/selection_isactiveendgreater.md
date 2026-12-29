# IsActiveEndGreater Property (Selection Object)

Indicates whether the active point is equal to the bottom point.

### \[JavaScript\]

```javascript
bGreater = document.selection.IsActiveEndGreater;
```

### \[VBScript\]

```vbscript
bGreater = document.selection.IsActiveEndGreater
```

## Examples

### \[JavaScript\]

The following example displays whether the cursor is at the start or at the end of the selection.

```javascript
if( document.selection.IsActiveEndGreater ) {
	alert( "End" );
}
else {
	alert( "Start" );
}
```

## Version

Supported on EmEditor Professional Version 4.00 or later.
