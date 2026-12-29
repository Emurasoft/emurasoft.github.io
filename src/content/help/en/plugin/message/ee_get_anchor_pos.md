# EE\_GET\_ANCHOR\_POS

Retrieves the origin point of the selection. You can send this message explicitly
or by using the [Editor\_GetAnchorPos](../macro/editor_getanchorpos) inline function.

```cpp
EE_GET_ANCHOR_POS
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
| POS\_CELL\_LOGICAL | CSV Cell Unit (Logical) |
| POS\_CELL\_VIEW | CSV Cell Unit (Display) |

All positions begin at 0. With POS\_CELL\_LOGICAL and POS\_CELL\_VIEW, `x` is the column of the CSV, and `y` is the line.

`pptPos`

Pointer to a [POINT\_PTR structure](../structure/point_ptr) that will receive the origin point of the
selection. If nothing is selected, the cursor position is returned.

## Return Values

The return value is not used.

## Version

Supported on EmEditor Professional Version 4.03 or later.
