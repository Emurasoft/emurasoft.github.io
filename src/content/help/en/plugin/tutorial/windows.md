# Plug-ins and Several Windows (Tutorial)

EmEditor can have several windows, and all of them use the same copy of your DLL. {{win}}

## Data of One Window

The framework creates one object of your class for each window, and deletes it when the window is closed. Put data that belongs to a window into the class:

```cpp
class CMyFrame : public CETLFrame<CMyFrame>
{
	// ...
	int m_nCount = 0;
};
```

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	m_nCount++;
	WCHAR sz[80];
	swprintf_s( sz, L"This window ran the plug-in %d times.", m_nCount );
	Editor_SetStatusW( hwndView, sz );
}
```

Each window has its own number. In the class, `m_hWnd` is the handle of the window (the frame). You can use it in most functions in place of `hwndView`.

## Data of All Windows

Global and static variables belong to all windows of the process. If the plug-in can only run in one window at a time, set `_ALLOW_MULTIPLE_INSTANCES` to FALSE.

## Find the Object

In a window procedure or a dialog procedure, you have only a window handle. This function of the framework returns the object:

```cpp
CMyFrame* pFrame = static_cast<CMyFrame*>( GetFrame( hwnd ) );
```

`GetFrame` works for all windows that belong to an EmEditor window: views, bars, and dialog boxes. It can return NULL while the window is being closed, so check the result.

## Objects and the End of the Plug-in

A user can remove or turn off a plug-in while EmEditor is running. Close your windows, stop your timers and threads, and free the memory when `EVENT_CLOSE_FRAME` comes. If something still runs after the DLL is unloaded, EmEditor stops working.

## See Also

- [Framework Functions](../framework/index)
- [Responding to Events (Tutorial)](events)
- [Saving Settings (Tutorial)](settings)
- [Terms in the Plug-in Reference](../terms)
