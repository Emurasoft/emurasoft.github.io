# Editor\_SetSelTypeEx

Sets the type of selection status. You can use this inline function or explicitly send
the [EE\_SET\_SEL\_TYPE message](../message/ee_set_sel_type).

```cpp
void Editor_SetSelTypeEx( HWND hwnd, BOOL bNeedAlways, UINT nSelType );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`bNeedAlways`

This parameter has an effect only if `nSelType` is SEL\_TYPE\_NONE. If it is FALSE, the selection is canceled. If it is TRUE, only the selection mode is reset, and the selected text stays selected.

`nSelType`

You can specify a combination of the following values. However, SEL\_TYPE\_NONE, SEL\_TYPE\_CHAR, SEL\_TYPE\_LINE, SEL\_TYPE\_BOX cannot be
combined with each other. Each of them can be combined with either SEL\_TYPE\_KEYBOARD or SEL\_TYPE\_KEEP.

| Value | Meaning |
| --- | --- |
| SEL\_TYPE\_NONE | Not selected. See `bNeedAlways`. |
| SEL\_TYPE\_CHAR | Stream selection mode. |
| SEL\_TYPE\_LINE | Line selection mode. |
| SEL\_TYPE\_BOX | Vertical selection mode. |
| SEL\_TYPE\_KEYBOARD | Specifies the keyboard selection mode. This value can be combined with another value. |
| SEL\_TYPE\_KEEP | Keeps the selection while the cursor keys move the cursor without it, as when Select Character or Select Line is chosen again. This value is effective only when multiple selections are enabled, and is ignored if SEL\_TYPE\_KEYBOARD is also specified. |

## Return Values

Not used.

## Examples

The following example selects the current line as a line selection.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_SetSelTypeEx( hwndView, TRUE, SEL_TYPE_LINE );   // selects the current line if nothing is selected
}
```

The code replaces the functions with the same names in `MyPlugin.cpp` of [Your First Plug-in (Tutorial)](../tutorial/first_plugin).

## Version

Supported on EmEditor Professional Version 5.00 or later.
