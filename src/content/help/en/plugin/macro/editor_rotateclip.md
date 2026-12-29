# Editor\_RotateClip

Rotates the entries of the Clipboard history. The contents of the Clipboard are replaced by the new first entry. You can use this inline function or explicitly send the [EE\_CLIP\_HISTORY](../message/ee_clip_history)
message.

In Version 26.5.3 and earlier, do not use this function. It damages the text of the entry that moves, and EmEditor can close unexpectedly. Send [EE\_CLIP\_HISTORY](../message/ee_clip_history) with CI\_MOVE\_CLIP instead, as in the example below.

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

## Examples

The following example inserts the first entry of the Clipboard history, and moves it to the end with CI\_MOVE\_CLIP. If you run the plug-in again, it inserts the next entry.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	UINT nFlags = 0;
	const UINT nSize = Editor_GetClip( hwndView, NULL, 0, 0, &nFlags );
	if( nSize == (UINT)-1 )  return;   // the history is empty
	std::vector<WCHAR> buf( nSize );
	nFlags = 0;
	Editor_GetClip( hwndView, buf.data(), nSize, 0, &nFlags );
	Editor_InsertW( hwndView, ( std::wstring( buf.data() ) + L"\n" ).c_str(), true );

	UINT nCount = 1;   // the number of the entries
	while( Editor_GetClip( hwndView, NULL, 0, nCount, &nFlags ) != (UINT)-1 )  nCount++;
	CLIP_INFO ci = { 0 };
	ci.cbSize = sizeof( ci );
	ci.nAction = CI_MOVE_CLIP;
	ci.iPos = 0;   // from the first position
	ci.nFlags = nCount - 1;   // to the last position
	SendMessage( hwndView, EE_CLIP_HISTORY, 0, (LPARAM)&ci );
}
```

## Version

Supported on EmEditor Version 9.00 or later.
