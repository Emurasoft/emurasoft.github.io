# Editor\_SetAnchorPos

Sets the origin point of the selection. You can use this inline function or explicitly send the [EE\_SET\_ANCHOR\_POS](../message/ee_set_anchor_pos) message.

```cpp
HRESULT Editor_SetAnchorPos( HWND hwnd, int nLogical, POINT_PTR* pptPos );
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

All positions begin at 0. With POS\_CELL\_LOGICAL and POS\_CELL\_VIEW, `x` is the column of the CSV, and `y` is the line.

`pptPos`

Pointer to a [POINT\_PTR structure](../structure/point_ptr) that specifies the origin point of the
selection.

## Return Values

Returns `S_OK` if successful. Returns `E_INVALIDARG` if `pptPos` is NULL, or if POS\_CELL\_LOGICAL or POS\_CELL\_VIEW is specified and the document is not in CSV mode.

## Examples

The following example extends the selection to the beginning of the document. The cursor does not move.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	POINT_PTR pt = { 0, 0 };
	Editor_SetAnchorPos( hwndView, POS_LOGICAL_W, &pt );
}
```

The code replaces the functions with the same names in `MyPlugin.cpp` of [Your First Plug-in (Tutorial)](../tutorial/first_plugin).

## Version

Supported on EmEditor Professional Version 4.03 or later.
