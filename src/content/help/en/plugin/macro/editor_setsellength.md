# Editor\_SetSelLength

Changes the character length of the selection. You can use this inline function or explicitly send the
[EE\_SET\_SEL\_LENGTH](../message/ee_set_sel_length)
message.

```cpp
void Editor_SetSelLength( HWND hwnd, UINT_PTR nLen );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`nLen`

Specifies the length of the selection in characters. CR+LF counts as two characters. The new selection begins at the beginning of the current selection, or at the cursor position if nothing is selected. If this parameter is 0, the selection is canceled, and the cursor moves to its beginning. The cursor stays at the beginning of the new selection, except in Fast View mode, where it moves to the end.

## Return Values

The return value is not used.

## Examples

The following example selects 5 characters from the beginning of the selection.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_SetSelLength( hwndView, 5 );
}
```

The code replaces the functions with the same names in `MyPlugin.cpp` of [Your First Plug-in (Tutorial)](../tutorial/first_plugin).
