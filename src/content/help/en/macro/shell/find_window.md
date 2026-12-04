# FindWindow Method (Shell Object)

Finds the top-level [Window object](../window/index) by a class name and/or by a window title.

## 

### \[JavaScript\]

```javascript
wnd = shell.FindWindow( strClass, strCaption );
```

### \[VBScript\]

```vbscript
wnd = shell.FindWindow( strClass, strCaption )
```

## Parameters

_strClass_

Specifies the window's class name. If this parameter is empty, all class names match.

_strCaption_

Specifies the window name (title). If this parameter is empty, all window names match.

## Examples

### \[JavaScript\]

```javascript
wnd = shell.FindWindow( "", "Calculator" );
wnd.SetForeground();
```

### \[VBScript\]

```vbscript
wnd = shell.FindWindow( "", "Calculator" )
wnd.SetForeground
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
