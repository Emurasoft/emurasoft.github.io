# Editor\_Free

Frees a specified plug-in. You can use this inline function or explicitly send
the [EE\_FREE](../message/ee_free) message.

EmEditor does not check the reference number of the plug-in. If other plug-ins may use it, check the number with [EE\_GET\_REF](../message/ee_get_ref) first. A plug-in must not free itself.

```cpp
BOOL Editor_Free( HWND hwnd, ATOM atom );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`atom`

Specifies a global atom (`GlobalAddAtom`) of the file name of the plug-in, for example `WordCount.dll`. If the plug-in is not directly in the PlugIns folder, use its path relative to this folder.

## Return Values

If the plug-in is freed, the return value is TRUE. If the plug-in is not
freed, the return value is FALSE.

## Examples

The following example frees the plug-in WordCount.dll if no other plug-in uses it.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const ATOM atom = GlobalAddAtomW( L"WordCount.dll" );
	if( Editor_GetRef( hwndView, atom ) <= 0 ){   // no other plug-in uses it
		const BOOL b = Editor_Free( hwndView, atom );
		Editor_SetStatusW( hwndView, b ? L"The plug-in was freed." : L"The plug-in is not loaded." );
	}
	GlobalDeleteAtom( atom );
}
```
