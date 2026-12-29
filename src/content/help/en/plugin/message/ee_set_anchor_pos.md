# EE\_SET\_ANCHOR\_POS

Sets the origin point of the selection. You can send this message explicitly or by
using the [Editor\_SetAnchorPos](../macro/editor_setanchorpos)
inline function.

```cpp
EE_SET_ANCHOR_POS
wParam = (WPARAM) (int) nLogical;
lParam = (LPARAM) (POINT_PTR*) pptPos;
```

## Parameters

`nLogical`

Specifies one of the following values.

| Value | Meaning |
| --- | --- |
| POS\_VIEW | Display Coordinates |
| POS\_LOGICAL\_A | Logical Coordinates (Count double-byte characters as two) |
| POS\_LOGICAL\_W | Logical Coordinates (Count double-byte characters as one) |
| POS\_CELL\_LOGICAL | CSV Cell Unit (Logical Coordinates) |
| POS\_CELL\_VIEW | CSV Cell Unit (Display Coordinates) |

All positions begin at 0. With POS\_CELL\_LOGICAL and POS\_CELL\_VIEW, `x` is the column of the CSV, and `y` is the line.

`pptPos`

Pointer to a [POINT\_PTR structure](../structure/point_ptr) that specifies the origin point of the
selection.

## Return Values

Returns `S_OK` if successful. Returns `E_INVALIDARG` if `pptPos` is NULL, or if POS\_CELL\_LOGICAL or POS\_CELL\_VIEW is specified and the document is not in CSV mode.

## Version

Supported on EmEditor Professional Version 4.03 or later.
