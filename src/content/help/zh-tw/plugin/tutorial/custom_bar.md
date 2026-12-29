# 自訂列 (教學)

自訂列是位於 EmEditor 視窗內的外掛程式視窗，就像[大綱顯示條](../../cmd/view/outline_bar)一樣。使用者可以將它移動到其他側，也可以關閉它。此範例會列出以 `# ` 開頭的行。使用者按一下清單中的某一行時，游標會移動到該行。 {{win}}

## 類別

在 `MyPlugin.h` 中，將 `_USE_CUSTOM_BAR` 變更為 TRUE。這樣 EmEditor 就會將此外掛程式與其他自訂列一起列出。請將下列幾行加入類別：

```cpp
HWND m_hwndBar = NULL;
HWND m_hwndList = NULL;
UINT m_nBarID = 0;
bool m_bUpdate = false;
void OpenBar( HWND hwndView );
void FillList( HWND hwndView );
void OnSelChange();
```

## 程式碼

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

// 建立視窗，並將其交給 EmEditor。
void CMyFrame::OpenBar( HWND hwndView )
{
	WNDCLASS wc = { 0 };
	wc.lpfnWndProc = BarProc;
	wc.hInstance = EEGetInstanceHandle();
	wc.hCursor = LoadCursor( NULL, IDC_ARROW );
	wc.lpszClassName = L"MyPluginBar";
	RegisterClass( &wc );   // 如果類別已註冊，則會失敗，但不會造成問題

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

// 列出以「# 」開頭的行。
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

// 將游標移動到使用者選取的標題。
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
		if( m_nBarID != 0 && pInfo->nID == m_nBarID ){   // 所有自訂列都會傳送此事件
			WriteProfileInt( L"Position", pInfo->iPos );
			WriteProfileInt( L"Open", ( pInfo->dwFlags & CLOSED_FRAME_WINDOW ) != 0 );
			m_hwndBar = m_hwndList = NULL;   // EmEditor 已終結視窗
			m_nBarID = 0;
		}
	}
	if( nEvent & EVENT_CLOSE_FRAME ){
		if( m_nBarID != 0 ){   // 正在卸載外掛程式
			Editor_CustomBarClose( m_hWnd, m_nBarID );
			WriteProfileInt( L"Open", TRUE );   // 重新載入外掛程式時，再次開啟該列
		}
		UnregisterClass( L"MyPluginBar", EEGetInstanceHandle() );   // 如果其他視窗仍有自訂列，則會失敗，但不會造成問題
	}
	if( m_nBarID != 0 && ( nEvent & ( EVENT_CHANGE | EVENT_DOC_SEL_CHANGED | EVENT_FILE_OPENED ) ) ){
		m_bUpdate = true;   // EmEditor 閒置時會重新建立清單
	}
	if( m_nBarID != 0 && m_bUpdate && ( nEvent & EVENT_IDLE ) ){
		m_bUpdate = false;
		FillList( hwndView );
	}
}
```

## 運作方式

1. `OpenBar` 會建立包含清單的視窗，並使用 [`Editor_CustomBarOpen`](../macro/editor_custombaropen) 將視窗交給 EmEditor。EmEditor 會將視窗放入自訂列，並調整其大小。
2. 文字變更時，`OnEvents` 只會設定 `m_bUpdate`。等到 `EVENT_IDLE` 傳送時才會重新建立清單，因此輸入文字仍然很流暢。
3. 自訂列關閉時，EmEditor 會終結您的視窗，並傳送 `EVENT_CUSTOM_BAR_CLOSED`。其他外掛程式的自訂列關閉時也會傳送此事件，因此請比較 ID。
4. 位置會儲存下來。如果視窗關閉時自訂列是開啟的，下次會再次開啟。

## 鍵盤

EmEditor 會在您的視窗收到按鍵之前，將許多按鍵當作快速鍵處理。若要優先處理自訂列中的按鍵，請加入 `PreTranslateMessage` 函式：

```cpp
BOOL CMyFrame::PreTranslateMessage( HWND hwndView, MSG* pMsg )
{
	if( pMsg->message == WM_KEYDOWN && pMsg->hwnd == m_hwndList ){
		if( pMsg->wParam == VK_ESCAPE ){
			Editor_ExecCommand( m_hWnd, EEID_ACTIVE_PANE );   // 回到文字
			return TRUE;
		}
	}
	if( m_hwndBar != NULL && IsDialogMessage( m_hwndBar, pMsg ) )  return TRUE;
	return FALSE;
}
```

在類別中，請移除空的 `PreTranslateMessage`，並宣告此函式。每次按下任何按鍵時都會呼叫此函式，因此請只對自訂列的按鍵傳回 TRUE。

## 另請參閱

- [CUSTOM\_BAR\_INFO](../structure/custom_bar_info)
- [CUSTOM\_BAR\_CLOSE\_INFO](../structure/custom_bar_close_info)
- [自訂工具列 (教學)](toolbar)
- [回應事件 (教學)](events)
- [深色模式和高解析度 (教學)](dark_mode)
- [自訂列中的網頁 (教學)](web_bar)
