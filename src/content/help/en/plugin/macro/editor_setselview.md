# Editor\_SetSelView

Changes the starting and ending position of the selection. You can use this inline function or explicitly send the [EE\_SET\_SEL\_VIEW](../message/ee_set_sel_view) message.

```cpp
void Editor_SetSelView( HWND hwnd, POINT_PTR* pptSelStart, POINT_PTR* pptSelEnd );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`pptSelStart`

Pointer to a [POINT\_PTR structure](../structure/point_ptr) that specifies the starting position of the
selection. The position is by display coordinates.

`pptSelEnd`

Pointer to a [POINT\_PTR structure](../structure/point_ptr) that specifies the ending position of the
selection. The position is by display coordinates.

## Return Values

The return value is not used.

## Examples

The following example selects the first line of the document without its newline. The positions are display coordinates.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	GET_LINE_INFO gli = { 0 };
	gli.flags = FLAG_LOGICAL;   // the first line (0)
	POINT_PTR ptLogical = { (LONG_PTR)Editor_GetLineW( hwndView, &gli, NULL ) - 1, 0 };
	POINT_PTR ptStart = { 0, 0 };
	POINT_PTR ptEnd;
	Editor_LogicalToView( hwndView, &ptLogical, &ptEnd );   // a tab is one character, but can be several columns
	Editor_SetSelView( hwndView, &ptStart, &ptEnd );
}
```

The code replaces the functions with the same names in `MyPlugin.cpp` of [Your First Plug-in (Tutorial)](../tutorial/first_plugin).
