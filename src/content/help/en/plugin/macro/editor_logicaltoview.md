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
