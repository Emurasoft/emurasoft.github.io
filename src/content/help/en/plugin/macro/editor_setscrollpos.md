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
cursor position will not be changed.

## Return Values

The return value is not used.

## Version

Supported on EmEditor Professional Version 3.00 or later.
