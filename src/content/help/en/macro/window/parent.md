# Parent Property (Window Object)

Returns the parent window object.

### \[JavaScript\]

```javascript
w = wnd.Parent;
```

### \[VBScript\]

```vbscript
Set w = wnd.Parent
```

## Remarks

This property is read-only. If the window has no parent window, this property returns null (Nothing in VBScript).

## Examples

### \[JavaScript\]

The following example displays the title of the window that contains the text area.

```javascript
wnd = Window.FindWindow( "EmEditorView", "" );
alert( wnd.Parent.Caption );
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
