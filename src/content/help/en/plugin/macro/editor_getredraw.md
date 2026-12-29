# Editor\_GetRedraw

Retrieves the flag that allows changes in EmEditor to be redrawn or prevents changes in EmEditor to be redrawn. You can use this inline function or explicitly send the
[EE\_GET\_REDRAW](../message/ee_get_redraw) message.

```cpp
BOOL Editor_GetRedraw( HWND hwnd );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

## Return Values

If changes are redrawn, the return value is TRUE. If changes are not redrawn, the return value is FALSE.

## Examples

The following example stops redrawing only if it is not stopped yet, and returns to the previous state at the end.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const BOOL bRedraw = Editor_GetRedraw( hwndView );
	if( bRedraw )  Editor_Redraw( hwndView, FALSE );
	Editor_ExecCommand( hwndView, EEID_EDIT_SELECT_ALL );
	Editor_ExecCommand( hwndView, EEID_MAKE_UPPER );
	if( bRedraw )  Editor_Redraw( hwndView, TRUE );
}
```

The code replaces the functions with the same names in `MyPlugin.cpp` of [Your First Plug-in (Tutorial)](../tutorial/first_plugin).

## Version

Supported on EmEditor Professional Version 5.00 or later.
