# Editor\_GetSelType

Obtains the type of selection status. You can use this inline function or explicitly send the [EE\_GET\_SEL\_TYPE](../message/ee_get_sel_type) message.

```cpp
int Editor_GetSelType( HWND hwnd );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

## Return Values

Returns a combination of the following values. SEL\_TYPE\_NONE, SEL\_TYPE\_CHAR, SEL\_TYPE\_LINE, and SEL\_TYPE\_BOX cannot be combined. SEL\_TYPE\_KEYBOARD, SEL\_TYPE\_KEEP, and SEL\_TYPE\_MULTI can be combined with other values. Use `(nSelType & SEL_TYPE_MASK)` to retrieve the type without these values.

In the Cell Selection mode, selected cells are not reported while no cell is being edited: the type is the same as if none is selected. To retrieve the selected cells, use [Editor\_GetSelStart](editor_getselstart) and [Editor\_GetSelEnd](editor_getselend) with POS\_CELL\_LOGICAL.

| Value | Meaning |
| --- | --- |
| SEL\_TYPE\_NONE | None is selected. |
| SEL\_TYPE\_CHAR | Characters are selected. |
| SEL\_TYPE\_LINE | Lines are selected. |
| SEL\_TYPE\_BOX | Boxes are selected. |
| SEL\_TYPE\_KEYBOARD | Selected by the keyboard. |
| SEL\_TYPE\_KEEP | The selection is kept while the cursor moves. |
| SEL\_TYPE\_MULTI | Multiple selections are available. |

## Examples

The following example displays the type of the selection.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	LPCWSTR psz = L"No selection";
	switch( Editor_GetSelType( hwndView ) & SEL_TYPE_MASK ){
	case SEL_TYPE_CHAR:  psz = L"Characters";  break;
	case SEL_TYPE_LINE:  psz = L"Lines";  break;
	case SEL_TYPE_BOX:   psz = L"Vertical selection";  break;
	}
	MessageBoxW( hwndView, psz, L"My Plug-in", MB_OK );
}
```

The code replaces the functions with the same names in `MyPlugin.cpp` of [Your First Plug-in (Tutorial)](../tutorial/first_plugin).

## Version

Supported on EmEditor Professional Version 3.00 or later.
