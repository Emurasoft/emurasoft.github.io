# Top Property (Window Object)

Returns or sets the vertical position of the specified window, in pixels.

### \[JavaScript\]

```javascript
y = wnd.Top;
wnd.Top = y;
```

### \[VBScript\]

```vbscript
y = wnd.Top
wnd.Top = y
```

## Remarks

This property returns a position in screen coordinates. When you set it for a child window, the position is relative to the client area of the parent window.

## Examples

### \[JavaScript\]

The following example moves the EmEditor window to the top of the screen.

```javascript
Window.Top = 0;
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
