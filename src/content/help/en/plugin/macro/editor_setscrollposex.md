# Editor\_SetScrollPosEx

Specifies the scroll bar position. You can use this inline function or explicitly send the [EE\_SET\_SCROLL\_POS](../message/ee_set_scroll_pos) message.

```cpp
void Editor_SetScrollPosEx( HWND hwnd, POINT_PTR* pptPos, BOOL bCanMoveCursor );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`pptPos`

Pointer to a [POINT\_PTR structure](../structure/point_ptr) that specifies the scroll bar positions. `y` is the number of display lines scrolled down, and `x` is the number of columns scrolled to the right. Both begin at 0. If heading lines are fixed at the top, add their number to `y` to get the first display line that scrolls. Nothing happens if one of them is negative. If a position is beyond the end, the end is used.

`bCanMoveCursor`

If this parameter is TRUE and if the
[**Move** **Cursor by Scrolling** check box](../../dlg/properties/scroll/index) is selected, the cursor position will also move. The cursor position does not move while text is selected, or in Fast View mode. If this parameter is FALSE, the cursor position will not move.

## Return Values

The return value is not used.

## Examples

The following example scrolls one page down. The cursor moves by the same number of lines if the **Move Cursor by Scrolling** check box is selected.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	POINT_PTR pt;
	SIZE_PTR sizePage;
	Editor_GetScrollPos( hwndView, &pt );
	Editor_GetPageSize( hwndView, &sizePage );
	pt.y += sizePage.cy;
	Editor_SetScrollPosEx( hwndView, &pt, TRUE );
}
```

The code replaces the functions with the same names in `MyPlugin.cpp` of [Your First Plug-in (Tutorial)](../tutorial/first_plugin).

## Version

Supported on EmEditor Professional Version 5.00 or later.
