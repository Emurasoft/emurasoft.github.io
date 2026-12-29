# hWnd Property (Window Object)

Retrieves or sets the handle value of the window.

### \[JavaScript\]

```javascript
h = wnd.hWnd;
wnd.hWnd = h;
```

### \[VBScript\]

```vbscript
h = wnd.hWnd
wnd.hWnd = h
```

## Examples

### \[JavaScript\]

The following example displays the handle of the EmEditor window as a hexadecimal number, as programs such as Spy++ show it.

```javascript
alert( Number( Window.hWnd ).toString( 16 ) );
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
