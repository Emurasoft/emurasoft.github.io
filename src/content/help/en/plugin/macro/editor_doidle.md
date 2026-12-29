# Editor\_DoIdle

Refreshes the toolbar, the window title, the tab, and others. You can use this inline function or explicitly send the [EE\_DO\_IDLE](../message/ee_do_idle) message.

```cpp
void Editor_DoIdle( HWND hwnd, BOOL bResetTab );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`bResetTab`

Resets the tab.

## Return Values

The return value is not used.

## Examples

The following example inserts the numbers from 1 to 5, and refreshes the toolbar and the title after each number.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	for( int i = 1; i <= 5; i++ ){
		WCHAR sz[20];
		swprintf_s( sz, L"%d ", i );
		Editor_InsertW( hwndView, sz );
		Editor_DoIdle( hwndView, FALSE );
		Sleep( 200 );
	}
}
```

The code replaces the functions with the same names in `MyPlugin.cpp` of [Your First Plug-in (Tutorial)](../tutorial/first_plugin).
