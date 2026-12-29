# LeftX Property (Window Object)

Returns or sets the horizontal position of the specified window, in pixels.

### \[JavaScript\]

```javascript
x = wnd.LeftX;
wnd.LeftX = x;
```

### \[VBScript\]

```vbscript
x = wnd.LeftX
wnd.LeftX = x
```

## Remarks

This property returns a position in screen coordinates. When you set it for a child window, the position is relative to the client area of the parent window.

## Examples

### \[JavaScript\]

The following example moves the EmEditor window to the left edge of the screen.

```javascript
Window.LeftX = 0;
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
