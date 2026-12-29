# EE\_GET\_CARET\_POS

Retrieves the current cursor position. You can send this message explicitly
or by using the [Editor\_GetCaretPos](../macro/editor_getcaretpos) inline function.

```cpp
EE_GET_CARET_POS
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

With POS\_VIEW, POS\_LOGICAL\_A, or POS\_LOGICAL\_W, you can also combine one of the following flags.

| Value | Meaning |
| --- | --- |
| POS\_WANT\_X | Returns the x coordinate of the cursor position. |
| POS\_WANT\_Y | Returns the y coordinate of the cursor position. |

`pptPos`

Pointer to a [POINT\_PTR structure](../structure/point_ptr) that will receive the current cursor position. This parameter must not be NULL.

## Return Values

If `nLogical` includes POS\_WANT\_X or POS\_WANT\_Y, the return value is the x or y coordinate of the cursor position (0 in Fast View mode). Otherwise, the return value is not used.
