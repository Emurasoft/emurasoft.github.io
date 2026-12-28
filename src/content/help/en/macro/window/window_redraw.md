# Redraw Property (Window Object)

Allows changes in EmEditor to be redrawn or prevents changes in EmEditor from being redrawn.

### \[JavaScript\]

```javascript
b = Redraw;
Redraw = b;
```

### \[VBScript\]

```vbscript
b = Redraw
Redraw = b
```

## Remarks

An error occurs if the Window object is not the EmEditor window.

## Examples

### \[JavaScript\]

The following example does not redraw the window while the macro changes the text, so the macro runs faster.

```javascript
Redraw = false;
for( i = 1; i <= 1000; i++ ) {
	document.writeln( i );
}
Redraw = true;
```

## Version

Supported on EmEditor Professional Version 5.00 or later.
