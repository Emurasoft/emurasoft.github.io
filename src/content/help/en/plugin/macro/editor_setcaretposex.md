# Editor\_SetCaretPosEx

Moves the cursor position and optionally extends the selection. You can use this inline function or explicitly send the [EE\_SET\_CARET\_POS](../message/ee_set_caret_pos) message.

```cpp
HRESULT Editor_SetCaretPosEx( HWND hwnd, int nLogical, POINT_PTR* pptPos, BOOL bExtend );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`nLogical`

Specifies one of the POS\_VIEW, POS\_LOGICAL\_\*, and POS\_CELL\_\* values. It can be combined with the POS\_SCROLL\_\* values.

| Value | Meaning |
| --- | --- |
| POS\_VIEW | Display Coordinates |
| POS\_LOGICAL\_A | Logical Coordinates (Count double-byte characters as two) |
| POS\_LOGICAL\_W | Logical Coordinates (Count double-byte characters as one) |
| POS\_CELL\_LOGICAL | CSV Cell Unit (Logical Coordinates) |
| POS\_CELL\_VIEW | CSV Cell Unit (Display Coordinates) |
| POS\_SCROLL\_ALWAYS | Used with POS\_SCROLL\_CENTER or POS\_SCROLL\_TOP. Scrolls even if the new cursor position is already visible. In Version 26.5.3 and earlier, POS\_SCROLL\_CENTER with this flag moves the cursor position to the top of the window, except in Fast View mode. |
| POS\_SCROLL\_CENTER | The cursor position becomes near the center of the window. |
| POS\_SCROLL\_DONT\_CARE | The cursor position becomes where the scrolling becomes minimum. |
| POS\_SCROLL\_TOP | The cursor position becomes the top of the window. |

All positions begin at 0. With POS\_CELL\_LOGICAL and POS\_CELL\_VIEW, `x` is the column of the CSV, and `y` is the line.

`pptPos`

Pointer to a [POINT\_PTR structure](../structure/point_ptr) that specifies the cursor position.

`bExtend`

Determines whether to extend the current selection. If `bExtend` is
TRUE, then the active end of the selection moves to the location while the
anchor end remains where it is. Otherwise, both ends are moved to the
specified location.

## Return Values

Returns `S_OK` if successful. Returns `E_INVALIDARG` if POS\_CELL\_LOGICAL or POS\_CELL\_VIEW is specified and the document is not in CSV mode. If the specified line does not exist, the cursor does not move, but `S_OK` is returned. With POS\_CELL\_LOGICAL and POS\_CELL\_VIEW, the cursor moves to the last line instead, except in Fast View mode.

## Examples

The following example selects the first 3 characters of the current line.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	POINT_PTR pt;
	Editor_GetCaretPos( hwndView, POS_LOGICAL_W, &pt );
	pt.x = 0;
	Editor_SetCaretPosEx( hwndView, POS_LOGICAL_W, &pt, FALSE );
	pt.x = 3;
	Editor_SetCaretPosEx( hwndView, POS_LOGICAL_W, &pt, TRUE );   // TRUE extends the selection
}
```

The code replaces the functions with the same names in `MyPlugin.cpp` of [Your First Plug-in (Tutorial)](../tutorial/first_plugin).

## Version

Supported on Version 4.03 or later. However, POS\_SCROLL\_DONT\_CARE, POS\_SCROLL\_CENTER, and POS\_SCROLL\_TOP flags are supported on Version 6.00 or later. POS\_SCROLL\_ALWAYS is supported on Version 7.00.4 or later.
