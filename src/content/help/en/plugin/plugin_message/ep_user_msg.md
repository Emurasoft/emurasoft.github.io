# EP\_USER\_MSG

Sends the plug-in user-defined messages.

```
EP_USER_MSG
hwnd = hwndView;
wParam = wParam;
lParam = lParam;
```

## Parameters

`hwndView`

The window handle to the EmEditor view.

`wParam`

The first parameter. The meaning of this parameter depends on the plug-in.

`lParam`

The second parameter. The meaning of this parameter depends on the plug-in.

## Return Values

The meaning of the return values depends on the plug-in.

## Remarks

This message is sent when another plug-in uses the [Editor\_ExecPlugin](../macro/editor_execplugin) inline function with PLUGIN\_FLAG\_USER\_MSG, or when a macro uses the [`ExecutePlugin`](../../macro/editor/editor_executeplugin) method with eePluginUserMessage.

## Version

Supported on Version 15.5 or later.
