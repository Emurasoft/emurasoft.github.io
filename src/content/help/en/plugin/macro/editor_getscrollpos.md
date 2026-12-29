# Editor\_GetScrollPos

Retrieves the current positions of the scroll bars. You can use this inline function or explicitly send the
[EE\_GET\_SCROLL\_POS](../message/ee_get_scroll_pos)
message.

```cpp
void Editor_GetScrollPos( HWND hwnd, POINT_PTR* pptPos );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`pptPos`

Pointer to a [POINT\_PTR structure](../structure/point_ptr) that will receive the scroll bar positions. `y` is the number of display lines scrolled down, and `x` is the number of columns scrolled to the right. Both begin at 0. If heading lines are fixed at the top, add their number to `y` to get the first display line that scrolls.

## Return Values

The return value is not used.

## Examples

The following example scrolls the document 10 lines down.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	POINT_PTR pt;
	Editor_GetScrollPos( hwndView, &pt );
	pt.y += 10;
	Editor_SetScrollPos( hwndView, &pt );
}
```

The code replaces the functions with the same names in `MyPlugin.cpp` of [Your First Plug-in (Tutorial)](../tutorial/first_plugin).
