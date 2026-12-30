# EE\_SET\_CARET\_POS

Moves the cursor position and optionally extends the selection. You can send this message explicitly or by
using the [Editor\_SetCaretPos](../macro/editor_setcaretpos) inline function or the [Editor\_SetCaretPosEx](../macro/editor_setcaretposex) inline function.

```cpp
EE_SET_CARET_POS
wParam = MAKEWPARAM( nLogical, bExtend );
lParam = (LPARAM) (POINT_PTR*) pptPos;
```

## Parameters

`nLogical`

Specifies one of the POS\_VIEW, POS\_LOGICAL\_\*, and POS\_CELL\_\* values. It can be combined with the POS\_SCROLL\_\* values.

| Value | Meaning |
| --- | --- |
| POS\_VIEW | Display Coordinates |
| POS\_LOGICAL\_A | Logical Coordinates (Count double-byte characters as two) |
| POS\_LOGICAL\_W | Logical Coordinates (Count double-byte characters as one) |
| POS\_CELL\_LOGICAL | CSV Cell Unit (Logical Coordinates) |
| POS\_CELL\_VIEW | CSV Cell Unit (Display Coordinates) |
| POS\_SCROLL\_DONT\_CARE | The cursor position becomes where the scrolling becomes minimum. |
| POS\_SCROLL\_CENTER | The cursor position becomes near the center of the window. |
| POS\_SCROLL\_TOP | The cursor position becomes the top of the window. |
| POS\_SCROLL\_ALWAYS | Used with POS\_SCROLL\_CENTER or POS\_SCROLL\_TOP. Scrolls even if the new cursor position is already visible. In Version 26.5.3 and earlier, POS\_SCROLL\_CENTER with this flag moves the cursor position to the top of the window, except in Fast View mode. |

All positions begin at 0. With POS\_CELL\_LOGICAL and POS\_CELL\_VIEW, `x` is the column of the CSV, and `y` is the line.

`bExtend`

Determines whether to extend the current selection. If `bExtend` is
TRUE, then the active end of the selection moves to the location while the
anchor end remains where it is. Otherwise, both ends are moved to the
specified location.

`pptPos`

Pointer to a [POINT\_PTR structure](../structure/point_ptr) that specifies the cursor position.

## Return Values

Returns `S_OK` if successful. Returns `E_INVALIDARG` if POS\_CELL\_LOGICAL or POS\_CELL\_VIEW is specified and the document is not in CSV mode. If the specified line does not exist, the cursor does not move, but `S_OK` is returned. With POS\_CELL\_LOGICAL and POS\_CELL\_VIEW, the cursor moves to the last line instead, except in Fast View mode.

## Version

Supported on Version 4.03 or later. However, POS\_SCROLL\_DONT\_CARE, POS\_SCROLL\_CENTER, and POS\_SCROLL\_TOP flags are supported on Version 6.00 or later. POS\_SCROLL\_ALWAYS is supported on Version 7.00.4 or later.
