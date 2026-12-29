# Editor\_SetCaretPos

Specifies the cursor position. You can use this inline function or explicitly send the [EE\_SET\_CARET\_POS](../message/ee_set_caret_pos) message.

```cpp
void Editor_SetCaretPos( HWND hwnd, int nLogical, POINT_PTR* pptPos );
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

## Return Values

The return value is not used.

## Examples

The following example moves the cursor to the beginning of the last line.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	POINT_PTR pt;
	pt.x = 0;
	pt.y = Editor_GetLines( hwndView, POS_LOGICAL_W ) - 1;
	Editor_SetCaretPos( hwndView, POS_LOGICAL_W, &pt );
}
```

The code replaces the functions with the same names in `MyPlugin.cpp` of [Your First Plug-in (Tutorial)](../tutorial/first_plugin).

## Version

Supported on Version 4.03 or later. However, POS\_SCROLL\_DONT\_CARE, POS\_SCROLL\_CENTER, and POS\_SCROLL\_TOP flags are supported on Version 6.00 or later. POS\_SCROLL\_ALWAYS is supported on Version 7.00.4 or later.
