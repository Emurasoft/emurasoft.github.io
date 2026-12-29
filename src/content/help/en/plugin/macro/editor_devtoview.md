# Editor\_DevToView

Converts the device (client) coordinates of a specified position to the
display coordinates. You can use this inline function or explicitly send the
[EE\_DEV\_TO\_VIEW](../message/ee_dev_to_view) message.

```cpp
void Editor_DevToView( HWND hwnd, POINT_PTR* pptDev, POINT_PTR* pptView );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`pptDev`

Pointer to a [POINT\_PTR structure](../structure/point_ptr) that specifies the device coordinates to be
converted.

`pptView`

Pointer to a [POINT\_PTR structure](../structure/point_ptr) to receive the converted display coordinates.

## Return Values

The return value is not used.

## Examples

The following example displays the line under the mouse pointer.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	POINT pt;
	GetCursorPos( &pt );
	ScreenToClient( hwndView, &pt );
	POINT_PTR ptDev = { pt.x, pt.y };
	POINT_PTR ptView, ptLogical;
	Editor_DevToView( hwndView, &ptDev, &ptView );
	Editor_ViewToLogical( hwndView, &ptView, &ptLogical );
	WCHAR sz[80];
	swprintf_s( sz, L"The mouse pointer is on line %Id.", ptLogical.y + 1 );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

The code replaces the functions with the same names in `MyPlugin.cpp` of [Your First Plug-in (Tutorial)](../tutorial/first_plugin).
