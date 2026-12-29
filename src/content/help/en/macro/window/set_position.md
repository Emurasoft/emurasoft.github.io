# SetPosition Method (Window Object)

Sets the size and position of the window.

### \[JavaScript\]

```javascript
wnd.SetPosition( x, y, width, height );
```

### \[VBScript\]

```vbscript
wnd.SetPosition x, y, width, height
```

## Parameters

`x`

Specifies the horizontal position of the window, in pixels.

`y`

Specifies the vertical position of the window, in pixels.

`width`

Specifies the width of the window, in pixels.

`height`

Specifies the height of the window, in pixels.

## Remarks

The position is in screen coordinates. For a child window, it is relative to the client area of the parent window.

## Examples

### \[JavaScript\]

The following example moves the EmEditor window to the top left of the screen, and changes its size.

```javascript
Window.SetPosition( 0, 0, 1200, 800 );
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
