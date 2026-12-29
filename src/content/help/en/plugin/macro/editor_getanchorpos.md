# Editor\_GetAnchorPos

Retrieves the origin point of the selection. You can use this inline function
or explicitly send the [EE\_GET\_ANCHOR\_POS](../message/ee_get_anchor_pos) message.

```cpp
void Editor_GetAnchorPos( HWND hwnd, int nLogical, POINT_PTR* pptPos );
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
| POS\_CELL\_LOGICAL | CSV Cell Unit (Logical) |
| POS\_CELL\_VIEW | CSV Cell Unit (Display) |

All positions begin at 0. With POS\_CELL\_LOGICAL and POS\_CELL\_VIEW, `x` is the column of the CSV, and `y` is the line.

`pptPos`

Pointer to a [POINT\_PTR structure](../structure/point_ptr) that will receive the origin point of the
selection. If nothing is selected, the cursor position is returned.

## Return Values

The return value is not used.

## Examples

The following example moves the cursor to the point where the selection began, and clears the selection.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	POINT_PTR pt;
	Editor_GetAnchorPos( hwndView, POS_LOGICAL_W, &pt );
	Editor_SetCaretPos( hwndView, POS_LOGICAL_W, &pt );
}
```

The code replaces the functions with the same names in `MyPlugin.cpp` of [Your First Plug-in (Tutorial)](../tutorial/first_plugin).

## Version

Supported on EmEditor Professional Version 4.03 or later.
