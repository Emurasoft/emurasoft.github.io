# Visible Property (Window Object)

Returns whether the window is visible.

### \[JavaScript\]

```javascript
b = wnd.Visible;
```

### \[VBScript\]

```vbscript
b = wnd.Visible
```

## Examples

### \[JavaScript\]

The following example displays the titles of the visible windows of all programs in the Output Bar.

```javascript
OutputBar.Visible = true;
wnds = shell.windows;
for( i = 1; i <= wnds.Count; i++ ) {
	wnd = wnds.Item( i );
	if( wnd.Visible && wnd.Caption != "" ) {
		OutputBar.writeln( wnd.Caption );
	}
}
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
