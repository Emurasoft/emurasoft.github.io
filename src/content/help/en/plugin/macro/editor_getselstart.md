# Editor\_GetSelStart

Retrieves the starting character position of the selection. You can use this inline function or explicitly send the [EE\_GET\_SEL\_START](../message/ee_get_sel_start) message.

```cpp
void Editor_GetSelStart( HWND hwnd, int nLogical, POINT_PTR* pptPos );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`nLogical`

Specifies one of the following values.

| Value | Meaning |
| --- | --- |
| POS\_VIEW | Display Coordinates |
| POS\_LOGICAL\_A | Logical Coordinates (Count double-byte characters as two) |
| POS\_LOGICAL\_W | Logical Coordinates (Count double-byte characters as one) |
| POS\_CELL\_LOGICAL | CSV Cell Unit (Logical Coordinates) |
| POS\_CELL\_VIEW | CSV Cell Unit (Display Coordinates) |

`pptPos`

Pointer to a [POINT\_PTR structure](../structure/point_ptr) that will receive the starting character
position of the selection.

## Return Values

The return value is not used.
