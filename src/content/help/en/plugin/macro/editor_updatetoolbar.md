# Editor\_UpdateToolbar

Updates a button status in a toolbar. You can use this inline function or explicitly send the [EE\_UPDATE\_TOOLBAR](../message/ee_update_toolbar) message.

```cpp
void Editor_UpdateToolbar( HWND hwnd, UINT nCmdID );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`nCmdID`

Specifies the command ID of the button. EmEditor updates the status of all toolbar buttons regardless of this value.

## Return Values

Return value is not used.
