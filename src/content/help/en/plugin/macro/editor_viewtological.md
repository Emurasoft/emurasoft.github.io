# Editor\_ViewToLogical

Converts the display coordinates of a specified position to the logical
coordinates. You can use this inline function or explicitly send the
[EE\_VIEW\_TO\_LOGICAL](../message/ee_view_to_logical)
message.

```cpp
void Editor_ViewToLogical( HWND hwnd, const POINT_PTR* pptView, POINT_PTR* pptLogical );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`pptView`

Pointer to a [POINT\_PTR structure](../structure/point_ptr) that specifies the display coordinates to be
converted.

`pptLogical`

Pointer to a [POINT\_PTR structure](../structure/point_ptr) that will receive the converted logical
coordinates.

## Return Values

The return value is not used.

## Examples

The following example displays the logical line at the top of the window.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	POINT_PTR ptView, ptLogical;
	Editor_GetScrollPos( hwndView, &ptView );
	ptView.x = 0;
	Editor_ViewToLogical( hwndView, &ptView, &ptLogical );
	WCHAR sz[80];
	swprintf_s( sz, L"The first visible line is line %Id.", ptLogical.y + 1 );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

The code replaces the functions with the same names in `MyPlugin.cpp` of [Your First Plug-in (Tutorial)](../tutorial/first_plugin).
