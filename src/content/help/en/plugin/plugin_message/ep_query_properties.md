# EP\_QUERY\_PROPERTIES

Queries whether the properties are available.

```
EP_QUERY_PROPERTIES
hwnd = hwndParent;
wParam = 0;
lParam = 0;
```

## Parameters

`hwndParent`

The window handle of the Plug-ins Settings dialog box, or the window handle to the EmEditor view when the properties are opened from a menu.

## Return Values

You must return TRUE if the properties are available, or FALSE if the
properties are not available.

If you use the [framework](../framework/index), it calls the function `QueryProperties` of your class when this message comes. For an example, see [Dialog Box for the Properties (Tutorial)](../tutorial/dialog).
