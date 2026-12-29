# Editor\_GetSelEnd

Retrieves the ending character position of the selection. You can use this inline function or explicitly send the [EE\_GET\_SEL\_END](../message/ee_get_sel_end) message.

```cpp
void Editor_GetSelEnd( HWND hwnd, int nLogical, POINT_PTR* pptPos );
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

Pointer to a [POINT\_PTR structure](../structure/point_ptr) that will receive the ending character
position of the selection. If nothing is selected, the cursor position is returned. If there are multiple selections, the beginning of the first selection and the end of the last selection are returned. To retrieve each selection, use [Editor\_GetMultiSel](editor_getmultisel).

In the Cell Selection mode, use POS\_CELL\_LOGICAL or POS\_CELL\_VIEW to retrieve the first and the last selected cell. With the other values, the cursor position is returned.

## Return Values

The return value is not used.

## Examples

The following example moves the cursor to the end of the selection, and clears the selection.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	POINT_PTR pt;
	Editor_GetSelEnd( hwndView, POS_LOGICAL_W, &pt );
	Editor_SetCaretPos( hwndView, POS_LOGICAL_W, &pt );
}
```

The code replaces the functions with the same names in `MyPlugin.cpp` of [Your First Plug-in (Tutorial)](../tutorial/first_plugin).
