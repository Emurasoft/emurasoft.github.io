# Children Property (Window Object)

Returns the [`Windows` collection](../windows/index) that represents child windows.

### \[JavaScript\]

```javascript
wnds = wnd.Children;
```

### \[VBScript\]

```vbscript
Set wnds = wnd.Children
```

## Remarks

The collection includes all descendant windows, not only the direct child windows.

## Examples

### \[JavaScript\]

The following example lists the class names of the windows inside the EmEditor window.

```javascript
OutputBar.Visible = true;
wnds = Window.Children;
for( i = 1; i <= wnds.Count; i++ ) {
	OutputBar.writeln( wnds.Item( i ).ClassName );
}
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
