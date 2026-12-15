# Editor\_SetClipPos

Sets the current position in the Clipboard history. You can use this inline function or explicitly send the [EE\_CLIP\_HISTORY](../message/ee_clip_history)
message.

```cpp
UINT Editor_SetClipPos( HWND hwnd, int iPos );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`iPos`

Specifies the new position in the Clipboard history.

## Return Values

The return value is the new position in the Clipboard history. If the message fails, the return value is -1.

## Version

Supported on EmEditor Version 9.00 or later.
