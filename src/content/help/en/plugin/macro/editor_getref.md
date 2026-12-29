# Editor\_GetRef

Retrieves the reference number of a specified plug-in. You can send this inline function or explicitly send the [EE\_GET\_REF](../message/ee_get_ref) message.

```cpp
int Editor_GetRef( HWND hwnd, ATOM atom );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`atom`

Specifies a global atom (`GlobalAddAtom`) of the file name of the plug-in, for example `WordCount.dll`. If the plug-in is not directly in the PlugIns folder, use its path relative to this folder.

## Return Values

The return value is the reference number of a specified plug-in. If the
return value is zero or less, the specified plug-in can be safely unloaded from
EmEditor.

## Examples

The following example displays the reference number of the **Word Count** plug-in.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const ATOM atom = GlobalAddAtomW( L"WordCount.dll" );
	if( atom == 0 )  return;
	WCHAR sz[80];
	swprintf_s( sz, L"Reference number: %d", Editor_GetRef( hwndView, atom ) );
	GlobalDeleteAtom( atom );
	Editor_SetStatusW( hwndView, sz );
}
```
