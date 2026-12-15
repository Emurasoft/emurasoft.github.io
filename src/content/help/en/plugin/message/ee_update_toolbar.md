# EE\_UPDATE\_TOOLBAR

Updates the button status in the toolbars. You can send this message explicitly or
by using the [Editor\_UpdateToolbar](../macro/editor_updatetoolbar) inline function.

```cpp
EE_UPDATE_TOOLBAR
wParam = (WPARAM) (UINT) nCmdID;
lParam = 0;
```

## Parameters

`nCmdID`

The identifier of the command on which the status is queried. See
[Command IDs](../cmdid/index). This parameter is currently ignored, and the status of all the toolbar buttons is updated.

## Return Values

Return value is not used.
