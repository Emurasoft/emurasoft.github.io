# ForegroundWindow Property (Shell Object)

Retrieves the current foreground window.

### \[JavaScript\]

```javascript
wnd = shell.ForegroundWindow;
```

### \[VBScript\]

```vbscript
Set wnd = shell.ForegroundWindow
```

## Examples

### \[JavaScript\]

```javascript
wnd = shell.ForegroundWindow;
str = wnd.Caption;
alert( str );
```

### \[VBScript\]

```vbscript
Set wnd = shell.ForegroundWindow
str = wnd.Caption
alert str
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
