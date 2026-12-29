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

## Examples

The following example displays the first and the last line of the selection.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	POINT_PTR ptStart, ptEnd;
	Editor_GetSelStart( hwndView, POS_LOGICAL_W, &ptStart );
	Editor_GetSelEnd( hwndView, POS_LOGICAL_W, &ptEnd );
	WCHAR sz[80];
	swprintf_s( sz, L"The selection is from line %Id to line %Id.", ptStart.y + 1, ptEnd.y + 1 );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

The code replaces the functions with the same names in `MyPlugin.cpp` of [Your First Plug-in (Tutorial)](../tutorial/first_plugin).
