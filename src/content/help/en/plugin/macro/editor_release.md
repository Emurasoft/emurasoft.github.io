# Editor\_Release

Decrements the reference number of the plug-in. You can use this inline function or explicitly send the [EE\_RELEASE](../message/ee_release) message.

```cpp
int Editor_Release( HWND hwnd, HINSTANCE hInstance );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`hInstance`

Specifies the instance handle for the plug-in.

## Return Values

The return value is the reference number of the plug-in after it's been decremented.
If the return value is less than or equal to zero, the specified plug-in can
be safely unloaded from EmEditor.

## Examples

The following example increments the reference number of the plug-in itself, and then decrements it again. Do this if EmEditor must not unload the plug-in for some time, for example while a thread runs.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const int nRef = Editor_AddRef( hwndView, EEGetInstanceHandle() );   // from now on, the plug-in must stay loaded
	const int nRef2 = Editor_Release( hwndView, EEGetInstanceHandle() );   // the plug-in may be unloaded again

	WCHAR sz[80];
	swprintf_s( sz, L"With the reference: %d, without it: %d", nRef, nRef2 );
	Editor_SetStatusW( hwndView, sz );
}
```
