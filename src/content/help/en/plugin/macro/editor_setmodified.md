# Editor\_SetModified

Changes the modified state of the text. You can use this inline function
or explicitly send the [EE\_SET\_MODIFIED](../message/ee_set_modified) message.

```cpp
void Editor_SetModified( HWND hwnd, BOOL bModified );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`bModified`

TRUE to change the state as modified, or FALSE to change the state as
unmodified.

## Return Values

The return value is not used.

## Examples

The following example inserts a line at the beginning of the document without changing the modified state.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const BOOL bModified = Editor_GetModified( hwndView );
	POINT_PTR pt = { 0, 0 };
	Editor_SetCaretPos( hwndView, POS_LOGICAL_W, &pt );
	Editor_InsertW( hwndView, L"-- For review only --\r\n" );
	Editor_SetModified( hwndView, bModified );
}
```

The code replaces the functions with the same names in `MyPlugin.cpp` of [Your First Plug-in (Tutorial)](../tutorial/first_plugin).
