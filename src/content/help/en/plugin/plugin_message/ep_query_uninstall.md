# EP\_QUERY\_UNINSTALL

Queries whether the plug-in can be uninstalled.

```
EP_QUERY_UNINSTALL
hwnd = hwndParent;
wParam = 0;
lParam = 0;
```

## Parameters

`hwndParent`

The window handle of the Plug-ins Settings dialog box.

## Return Values

If the plug-in can be uninstalled, the return value is TRUE. If the plug-in
cannot be uninstalled, the return value is FALSE.

If you use the [framework](../framework/index), it calls the function `QueryUninstall` of your class when this message comes. For an example, see [EP\_SET\_UNINSTALL](ep_set_uninstall).
