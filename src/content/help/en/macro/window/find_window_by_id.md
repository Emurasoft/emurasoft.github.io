# FindWindowByID Method (Window Object)

Finds the child window object by the window identifier.

### \[JavaScript\]

```javascript
wndChild = wnd.FindWindowByID( id );
```

### \[VBScript\]

```vbscript
Set wndChild = wnd.FindWindowByID( id )
```

## Parameters

`id`

Specifies the window identifier.

## Remarks

This method searches all descendant windows of the window. If no window has the identifier, an error occurs.

## Version

Supported on EmEditor Professional Version 7.00 or later.
