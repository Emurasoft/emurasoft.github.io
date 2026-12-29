# Valid Property (Window Object)

Returns whether the window handle is valid.

### \[JavaScript\]

```javascript
b = wnd.Valid;
```

### \[VBScript\]

```vbscript
b = wnd.Valid
```

## Examples

### \[JavaScript\]

The following example checks whether a window still exists.

```javascript
wnd = shell.FindWindow( "EmEditorMainFrame3", "" );
Sleep( 1000 );
if( wnd && wnd.Valid ) {
	alert( "The window is still open." );
}
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
