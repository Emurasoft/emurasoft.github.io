# Editor\_GetClipPos

Retrieves the current position in the Clipboard history. You can use this inline function or explicitly send the [EE\_CLIP\_HISTORY](../message/ee_clip_history)
message.

```cpp
int Editor_GetClipPos( HWND hwnd );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

## Return Values

The return value is the current position in the Clipboard history. If the message fails, the return value is -1.

## Examples

The following example displays the position of the entry that the command **Cycle Clipboard Ring** inserts next.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR sz[80];
	swprintf_s( sz, L"Position: %d", Editor_GetClipPos( hwndView ) );
	Editor_SetStatusW( hwndView, sz );
}
```

## Version

Supported on EmEditor Version 9.00 or later.
