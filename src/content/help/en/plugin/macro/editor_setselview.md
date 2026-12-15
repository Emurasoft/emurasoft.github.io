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
