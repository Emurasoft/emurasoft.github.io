# Editor\_GetRedraw

Retrieves the flag that allows changes in EmEditor to be redrawn or prevents changes in EmEditor to be redrawn. You can use this inline function or explicitly send the
[EE\_GET\_REDRAW](../message/ee_get_redraw) message.

```cpp
BOOL Editor_GetRedraw( HWND hwnd );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

## Return Values

If changes are redrawn, the return value is TRUE. If changes are not redrawn, the return value is FALSE.

## Version

Supported on EmEditor Professional Version 5.00 or later.
