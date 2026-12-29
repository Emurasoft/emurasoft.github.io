# Editor\_SetScrollPos

Specifies the scroll bar position. You can use this inline function or explicitly send the [EE\_SET\_SCROLL\_POS](../message/ee_set_scroll_pos) message.

```cpp
void Editor_SetScrollPos( HWND hwnd, POINT_PTR* pptPos );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`pptPos`

Pointer to a [POINT\_PTR structure](../structure/point_ptr) that specifies the scroll bar positions. The
cursor position will not be changed. `y` is the number of display lines scrolled down, and `x` is the number of columns scrolled to the right. Both begin at 0. If heading lines are fixed at the top, add their number to `y` to get the first display line that scrolls. Nothing happens if one of them is negative. If a position is beyond the end, the end is used.

## Return Values

The return value is not used.

## Examples

The following example scrolls to the beginning of the document. The cursor does not have to stay in the window.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	POINT_PTR pt = { 0, 0 };
	Editor_SetScrollPos( hwndView, &pt );
}
```

The code replaces the functions with the same names in `MyPlugin.cpp` of [Your First Plug-in (Tutorial)](../tutorial/first_plugin).

## Version

Supported on EmEditor Professional Version 3.00 or later.
