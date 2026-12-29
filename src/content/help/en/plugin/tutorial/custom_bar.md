# Custom Bar (Tutorial)

A custom bar is a window of your plug-in inside the EmEditor window, like the [Outline bar](../../cmd/view/outline_bar). The user can move it to another side and close it. This example lists the lines that begin with `# `. When the user clicks a line in the list, the cursor moves to it. {{win}}

## Class

In `MyPlugin.h`, change `_USE_CUSTOM_BAR` to TRUE. EmEditor then lists the plug-in with the other bars. Add these lines to the class:

```cpp
HWND m_hwndBar = NULL;
HWND m_hwndList = NULL;
UINT m_nBarID = 0;
bool m_bUpdate = false;
void OpenBar( HWND hwndView );
void FillList( HWND hwndView );
void OnSelChange();
```

## Code

```cpp
static LRESULT CALLBACK BarProc( HWND hwnd, UINT msg, WPARAM wParam, LPARAM lParam )
{
	CMyFrame* pFrame = (CMyFrame*)GetWindowLongPtr( hwnd, GWLP_USERDATA );
	switch( msg ){
	case WM_SIZE:
		if( pFrame != NULL && pFrame->m_hwndList != NULL ){
			MoveWindow( pFrame->m_hwndList, 0, 0, GET_X_LPARAM( lParam ), GET_Y_LPARAM( lParam ), TRUE );
		}
		return 0;
	case WM_SETFOCUS:
		if( pFrame != NULL )  SetFocus( pFrame->m_hwndList );
		return 0;
	case WM_COMMAND:
		if( pFrame != NULL && HIWORD( wParam ) == LBN_SELCHANGE )  pFrame->OnSelChange();
		return 0;
	case WM_CTLCOLORLISTBOX:
		if( pFrame != NULL ){
			const LRESULT hbr = Editor_Info( pFrame->m_hWnd, EI_WM_CTLCOLOR, (LPARAM)wParam );
			if( hbr )  return hbr;
		}
		break;
	}
	return DefWindowProc( hwnd, msg, wParam, lParam );
}

// Creates the window, and gives it to EmEditor.
void CMyFrame::OpenBar( HWND hwndView )
{
	WNDCLASS wc = { 0 };
	wc.lpfnWndProc = BarProc;
	wc.hInstance = EEGetInstanceHandle();
	wc.hCursor = LoadCursor( NULL, IDC_ARROW );
	wc.lpszClassName = L"MyPluginBar";
	RegisterClass( &wc );   // fails if the class is already registered, which is not a problem

	m_hwndBar = CreateWindowEx( WS_EX_CONTROLPARENT, wc.lpszClassName, NULL, WS_CHILD | WS_VISIBLE | WS_CLIPCHILDREN, 0, 0, 200, 200, m_hWnd, NULL, wc.hInstance, NULL );
	if( m_hwndBar == NULL )  return;
	m_hwndList = CreateWindow( L"LISTBOX", NULL, WS_CHILD | WS_VISIBLE | WS_VSCROLL | LBS_NOTIFY | LBS_NOINTEGRALHEIGHT, 0, 0, 200, 200, m_hwndBar, (HMENU)1, wc.hInstance, NULL );
	SendMessage( m_hwndList, WM_SETFONT, (WPARAM)GetStockObject( DEFAULT_GUI_FONT ), FALSE );
	SetWindowLongPtr( m_hwndBar, GWLP_USERDATA, (LONG_PTR)this );

	CUSTOM_BAR_INFO cbi = { 0 };
	cbi.cbSize = sizeof( cbi );
	cbi.hwndClient = m_hwndBar;
	cbi.pszTitle = L"Headings";
	cbi.iPos = GetProfileInt( L"Position", CUSTOM_BAR_LEFT );
	m_nBarID = Editor_CustomBarOpen( m_hWnd, &cbi );
	if( m_nBarID == 0 ){
		DestroyWindow( m_hwndBar );
		m_hwndBar = m_hwndList = NULL;
		return;
	}
	FillList( hwndView );
}

// Lists the lines that begin with "# ".
void CMyFrame::FillList( HWND hwndView )
{
	SendMessage( m_hwndList, WM_SETREDRAW, FALSE, 0 );
	SendMessage( m_hwndList, LB_RESETCONTENT, 0, 0 );
	const UINT_PTR nLines = Editor_GetLines( hwndView, POS_LOGICAL_W );
	for( UINT_PTR y = 0; y < nLines; y++ ){
		WCHAR sz[200] = { 0 };
		GET_LINE_INFO gli = { 0 };
		gli.flags = FLAG_LOGICAL;
		gli.yLine = y;
		gli.cch = _countof( sz );
		Editor_GetLineW( hwndView, &gli, sz );
		if( wcsncmp( sz, L"# ", 2 ) == 0 ){
			const LRESULT i = SendMessage( m_hwndList, LB_ADDSTRING, 0, (LPARAM)( sz + 2 ) );
			SendMessage( m_hwndList, LB_SETITEMDATA, i, (LPARAM)y );
		}
	}
	SendMessage( m_hwndList, WM_SETREDRAW, TRUE, 0 );
	InvalidateRect( m_hwndList, NULL, TRUE );
}

// Moves the cursor to the heading that the user selected.
void CMyFrame::OnSelChange()
{
	const LRESULT i = SendMessage( m_hwndList, LB_GETCURSEL, 0, 0 );
	if( i == LB_ERR )  return;
	POINT_PTR pt = { 0, (LONG_PTR)SendMessage( m_hwndList, LB_GETITEMDATA, i, 0 ) };
	Editor_SetCaretPos( m_hWnd, POS_LOGICAL_W, &pt );
}

void CMyFrame::OnCommand( HWND hwndView )
{
	if( m_nBarID == 0 )  OpenBar( hwndView );
	else Editor_CustomBarClose( m_hWnd, m_nBarID );
}

BOOL CMyFrame::QueryStatus( HWND hwndView, LPBOOL pbChecked )
{
	*pbChecked = ( m_nBarID != 0 );
	return TRUE;
}

void CMyFrame::OnEvents( HWND hwndView, UINT nEvent, LPARAM lParam )
{
	if( ( nEvent & EVENT_CREATE_FRAME ) && GetProfileInt( L"Open", FALSE ) ){
		OpenBar( hwndView );
	}
	if( nEvent & EVENT_CUSTOM_BAR_CLOSED ){
		const CUSTOM_BAR_CLOSE_INFO* pInfo = (const CUSTOM_BAR_CLOSE_INFO*)lParam;
		if( m_nBarID != 0 && pInfo->nID == m_nBarID ){   // the event is sent for all bars
			WriteProfileInt( L"Position", pInfo->iPos );
			WriteProfileInt( L"Open", ( pInfo->dwFlags & CLOSED_FRAME_WINDOW ) != 0 );
			m_hwndBar = m_hwndList = NULL;   // EmEditor destroyed the window
			m_nBarID = 0;
		}
	}
	if( nEvent & EVENT_CLOSE_FRAME ){
		if( m_nBarID != 0 ){   // the plug-in is being unloaded
			Editor_CustomBarClose( m_hWnd, m_nBarID );
			WriteProfileInt( L"Open", TRUE );   // open the bar again when the plug-in is loaded again
		}
		UnregisterClass( L"MyPluginBar", EEGetInstanceHandle() );   // fails if another window still has the bar, which is not a problem
	}
	if( m_nBarID != 0 && ( nEvent & ( EVENT_CHANGE | EVENT_DOC_SEL_CHANGED | EVENT_FILE_OPENED ) ) ){
		m_bUpdate = true;   // the list is made again when EmEditor is idle
	}
	if( m_nBarID != 0 && m_bUpdate && ( nEvent & EVENT_IDLE ) ){
		m_bUpdate = false;
		FillList( hwndView );
	}
}
```

## How It Works

1. `OpenBar` creates a window with a list, and gives it to EmEditor with [`Editor_CustomBarOpen`](../macro/editor_custombaropen). EmEditor puts it into the bar and changes its size.
2. When the text changes, `OnEvents` only sets `m_bUpdate`. The list is made again when `EVENT_IDLE` comes, so typing stays fast.
3. When the bar is closed, EmEditor destroys your window and sends `EVENT_CUSTOM_BAR_CLOSED`. The event is also sent for the bars of other plug-ins, so compare the ID.
4. The position is saved. If the bar was open when the window was closed, it opens again the next time.

## Keyboard

EmEditor handles many keys as shortcuts before your window receives them. Add the function `PreTranslateMessage` to handle keys in the bar first:

```cpp
BOOL CMyFrame::PreTranslateMessage( HWND hwndView, MSG* pMsg )
{
	if( pMsg->message == WM_KEYDOWN && pMsg->hwnd == m_hwndList ){
		if( pMsg->wParam == VK_ESCAPE ){
			Editor_ExecCommand( m_hWnd, EEID_ACTIVE_PANE );   // back to the text
			return TRUE;
		}
	}
	if( m_hwndBar != NULL && IsDialogMessage( m_hwndBar, pMsg ) )  return TRUE;
	return FALSE;
}
```

In the class, remove the empty `PreTranslateMessage` and declare this one. The function is called for all keys, so return TRUE only for the keys of your bar.

## See Also

- [CUSTOM\_BAR\_INFO](../structure/custom_bar_info)
- [CUSTOM\_BAR\_CLOSE\_INFO](../structure/custom_bar_close_info)
- [Custom Toolbar (Tutorial)](toolbar)
- [Responding to Events (Tutorial)](events)
- [Dark Mode and High Resolutions (Tutorial)](dark_mode)
- [Web Page in a Custom Bar (Tutorial)](web_bar)
