# EP\_SET\_PROPERTIES

Requests the plug-in to display the properties.

```
EP_SET_PROPERTIES
hwnd = hwndParent;
wParam = 0;
lParam = 0;
```

## Parameters

`hwndParent`

The window handle of the Plug-ins Settings dialog box, or the window handle to the EmEditor view when the properties are opened from a menu.

## Return Values

You must return TRUE if the properties have been displayed, or FALSE if the
properties have not been displayed.
