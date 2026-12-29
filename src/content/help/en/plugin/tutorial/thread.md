# Long Work in the Background (Tutorial)

While a plug-in works, the user cannot type. If the work takes more than a moment, for example a download, do it in another thread. {{win}}

## Rules

- Call the `Editor_...` functions only in the thread of EmEditor. Read the text before you start the thread, and write the result after the thread ends.
- Send the result with `PostMessage` to a window of your plug-in. A window that is never displayed is sufficient.
- Stop the thread when the window is closed. Otherwise, the thread runs code of a DLL that is already unloaded.

## Example

```cpp
constexpr UINT WM_FINISHED = WM_APP + 1;

// This window gets the message of the thread. The function runs in the thread of EmEditor again.
static LRESULT CALLBACK NotifyProc( HWND hwnd, UINT msg, WPARAM wParam, LPARAM lParam )
{
	if( msg == WM_FINISHED ){
		CMyFrame* pFrame = (CMyFrame*)GetWindowLongPtr( hwnd, GWLP_USERDATA );
		if( pFrame->m_thread.joinable() )  pFrame->m_thread.join();
		WCHAR sz[80];
		swprintf_s( sz, L"The result is %d.", (int)lParam );
		MessageBoxW( pFrame->m_hWnd, sz, L"My Plug-in", MB_OK );
		return 0;
	}
	return DefWindowProc( hwnd, msg, wParam, lParam );
}

void CMyFrame::OnCommand( HWND hwndView )
{
	if( m_thread.joinable() )  return;   // still working
	if( m_hwndNotify == NULL ){
		WNDCLASS wc = { 0 };
		wc.lpfnWndProc = NotifyProc;
		wc.hInstance = EEGetInstanceHandle();
		wc.lpszClassName = L"MyPluginNotify";
		RegisterClass( &wc );
		m_hwndNotify = CreateWindow( wc.lpszClassName, NULL, 0, 0, 0, 0, 0, HWND_MESSAGE, NULL, wc.hInstance, NULL );
		if( m_hwndNotify == NULL )  return;
		SetWindowLongPtr( m_hwndNotify, GWLP_USERDATA, (LONG_PTR)this );
	}
	m_bStop = false;
	const HWND hwndNotify = m_hwndNotify;
	m_thread = std::thread( [this, hwndNotify]() {
		int nResult = 0;
		for( int i = 0; i < 100 && !m_bStop; i++ ){   // the long work
			Sleep( 1 );
			nResult += i;
		}
		PostMessage( hwndNotify, WM_FINISHED, 0, nResult );
	} );
}

void CMyFrame::OnEvents( HWND hwndView, UINT nEvent, LPARAM lParam )
{
	if( ( nEvent & EVENT_CLOSE_FRAME ) && m_hwndNotify != NULL ){
		m_bStop = true;   // the thread must end before the DLL is unloaded
		if( m_thread.joinable() )  m_thread.join();
		DestroyWindow( m_hwndNotify );
		m_hwndNotify = NULL;
		UnregisterClass( L"MyPluginNotify", EEGetInstanceHandle() );
	}
}
```

In `MyPlugin.h`, include `<thread>` and `<atomic>`, and add these lines to the class:

```cpp
HWND m_hwndNotify = NULL;
std::thread m_thread;
std::atomic<bool> m_bStop{ false };
```

Every window has its own thread, so closing one window does not stop the work of another window.

The user can change the text or select another tab while the thread runs. Keep the handle of the document (`EI_GET_ACTIVE_DOC`), and check that it is still the active document before you write the result.

## See Also

- [Responding to Events (Tutorial)](events)
- [Working with Documents and Files (Tutorial)](documents)
- [Running Other Programs (Tutorial)](external_program)
- [Timers and Delayed Work (Tutorial)](timer)
- [Using a Web Service (Tutorial)](web_service)
- [Making a Plug-in Faster (Tutorial)](speed)
