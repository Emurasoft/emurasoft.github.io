# Editor\_Redraw

Allows changes in EmEditor to be redrawn or prevents changes in EmEditor from
being redrawn. You can use this inline function or explicitly send the
[EE\_REDRAW](../message/ee_redraw) message.

```cpp
void Editor_Redraw( HWND hwnd, BOOL bRedraw );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`bRedraw`

Specifies the redraw state. If this parameter is TRUE, the content can be
redrawn after a change. If this parameter is FALSE, the content cannot be
redrawn after a change. If redrawing is not stopped, TRUE does nothing. Calls are not counted: one call with TRUE ends all previous calls with FALSE.

## Return Values

The return value is not used.

## Examples

The following example inserts 1,000 lines. The window is not redrawn until all lines are inserted, so this is faster.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_Redraw( hwndView, FALSE );
	for( int i = 1; i <= 1000; i++ ){
		WCHAR sz[40];
		swprintf_s( sz, L"Line %d\r\n", i );
		Editor_InsertW( hwndView, sz );
	}
	Editor_Redraw( hwndView, TRUE );
}
```

The code replaces the functions with the same names in `MyPlugin.cpp` of [Your First Plug-in (Tutorial)](../tutorial/first_plugin).
