# Editor\_LogicalToView

Converts the logical coordinates to the display coordinates. You can use this inline function or explicitly send the [EE\_LOGICAL\_TO\_VIEW](../message/ee_logical_to_view) message.

```cpp
void Editor_LogicalToView( HWND hwnd, POINT_PTR* pptLogical, POINT_PTR* pptView );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`pptLogical`

Pointer to a [POINT\_PTR structure](../structure/point_ptr) that specifies the logical coordinates to be
converted.

`pptView`

Pointer to a [POINT\_PTR structure](../structure/point_ptr) to receive the converted display coordinates.

## Return Values

The return value is not used.

## Examples

The following example displays the line of the cursor in logical and in display coordinates. The two are different if lines are wrapped.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	POINT_PTR ptLogical, ptView;
	Editor_GetCaretPos( hwndView, POS_LOGICAL_W, &ptLogical );
	Editor_LogicalToView( hwndView, &ptLogical, &ptView );
	WCHAR sz[80];
	swprintf_s( sz, L"Logical line: %Id, display line: %Id", ptLogical.y + 1, ptView.y + 1 );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

The code replaces the functions with the same names in `MyPlugin.cpp` of [Your First Plug-in (Tutorial)](../tutorial/first_plugin).
