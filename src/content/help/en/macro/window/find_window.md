# FindWindow Method (Window Object)

Finds the child [Window object](../window/index) by a class name and/or by a window title.

### \[JavaScript\]

```javascript
wndChild = wnd.FindWindow( strClass, strCaption );
```

### \[VBScript\]

```vbscript
Set wndChild = wnd.FindWindow( strClass, strCaption )
```

## Parameters

`strClass`

Specifies the window's class name. If this parameter is empty, all class names match.

`strCaption`

Specifies the window name (title). If this parameter is empty, all window names match.

## Remarks

This method searches only the direct child windows of the window. If no child window matches, an error occurs.

## Examples

### \[JavaScript\]

```javascript
wnd = FindWindow( "EmEditorView", "" );
alert( wnd.Caption );
```

### \[VBScript\]

```vbscript
Set wnd = FindWindow( "EmEditorView", "" )
alert wnd.Caption
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
