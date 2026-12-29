# Editor\_ViewToDev

Converts the display coordinates of a specified position to the device
(client) coordinates. You can use this inline function or explicitly send the
[EE\_VIEW\_TO\_DEV](../message/ee_view_to_dev) message.

```cpp
void Editor_ViewToDev( HWND hwnd, POINT_PTR* pptView, POINT_PTR* pptDev );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`pptView`

Pointer to a [POINT\_PTR structure](../structure/point_ptr) that specifies the display coordinates to be
converted.

`pptDev`

Pointer to a [POINT\_PTR structure](../structure/point_ptr) to receive the converted device coordinates. The x or y value of this structure might become LONG\_PTR\_MIN or LONG\_PTR\_MAX
if the specified position is invalid or the specified position is very far from the screen rectangle.

## Return Values

The return value is not used.

## Examples

The following example displays a menu at the cursor position.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	POINT_PTR ptView, ptDev;
	Editor_GetCaretPos( hwndView, POS_VIEW, &ptView );
	Editor_ViewToDev( hwndView, &ptView, &ptDev );
	POINT pt = { (LONG)ptDev.x, (LONG)ptDev.y };
	ClientToScreen( hwndView, &pt );

	HMENU hMenu = CreatePopupMenu();
	AppendMenuW( hMenu, MF_STRING, 1, L"Insert \"Yes\"" );
	AppendMenuW( hMenu, MF_STRING, 2, L"Insert \"No\"" );
	const UINT nCmd = TrackPopupMenu( hMenu, TPM_RETURNCMD, pt.x, pt.y, 0, hwndView, NULL );
	DestroyMenu( hMenu );
	if( nCmd == 1 )  Editor_InsertW( hwndView, L"Yes" );
	if( nCmd == 2 )  Editor_InsertW( hwndView, L"No" );
}
```

The code replaces the functions with the same names in `MyPlugin.cpp` of [Your First Plug-in (Tutorial)](../tutorial/first_plugin).
