# EE\_GET\_SCROLL\_POS

Retrieves the current positions of the scroll bars. You can send this message
explicitly or use the
[Editor\_GetScrollPos](../macro/editor_getscrollpos)
inline function.

```cpp
EE_GET_SCROLL_POS
wParam = 0;
lParam = (LPARAM) (POINT_PTR*) pptPos;
```

## Parameters

`pptPos`

Pointer to a [POINT\_PTR structure](../structure/point_ptr) that will receive the scroll bar positions. `y` is the number of display lines scrolled down, and `x` is the number of columns scrolled to the right. Both begin at 0. If heading lines are fixed at the top, add their number to `y` to get the first display line that scrolls.

## Return Values

The return value is not used.
