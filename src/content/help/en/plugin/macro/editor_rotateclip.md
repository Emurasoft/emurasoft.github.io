# Editor\_RotateClip

Rotates the entries of the Clipboard history. The contents of the Clipboard are replaced by the new first entry. You can use this inline function or explicitly send the [EE\_CLIP\_HISTORY](../message/ee_clip_history)
message.

```cpp
UINT Editor_RotateClip( HWND hwnd, int iDirection );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`iDirection`

Specifies the direction of the rotation. If this is positive, the first (newest) entry moves to the end of the Clipboard history. If this is negative, the last entry moves to the front. If this is 0, the Clipboard history does not change.

## Return Values

The return value is 1 if succeeded. If the Clipboard history is empty or `iDirection` is 0, the return value is -1.

## Version

Supported on EmEditor Version 9.00 or later.
