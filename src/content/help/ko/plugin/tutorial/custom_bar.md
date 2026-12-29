# 사용자 지정 모음 (튜토리얼)

사용자 지정 모음은 [윤곽 모음](../../cmd/view/outline_bar)처럼 EmEditor 창 안에 있는 플러그 인의 창입니다. 사용자는 사용자 지정 모음을 다른 쪽으로 옮기거나 닫을 수 있습니다. 다음 예시는 `# `로 시작하는 줄을 목록에 표시합니다. 사용자가 목록의 줄을 클릭하면 커서가 그 줄로 이동합니다. {{win}}

## 클래스

`MyPlugin.h`에서 `_USE_CUSTOM_BAR`를 TRUE로 변경합니다. 그러면 EmEditor가 플러그 인을 다른 모음과 함께 목록에 표시합니다. 클래스에 다음 줄을 추가합니다.

```cpp
HWND m_hwndBar = NULL;
HWND m_hwndList = NULL;
UINT m_nBarID = 0;
bool m_bUpdate = false;
void OpenBar( HWND hwndView );
void FillList( HWND hwndView );
void OnSelChange();
```

## 코드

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

// 창을 만들어 EmEditor에 전달합니다.
void CMyFrame::OpenBar( HWND hwndView )
{
	WNDCLASS wc = { 0 };
	wc.lpfnWndProc = BarProc;
	wc.hInstance = EEGetInstanceHandle();
	wc.hCursor = LoadCursor( NULL, IDC_ARROW );
	wc.lpszClassName = L"MyPluginBar";
	RegisterClass( &wc );   // 클래스가 이미 등록되어 있으면 실패하지만 문제없음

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

// "# "로 시작하는 줄을 목록에 표시합니다.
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

// 사용자가 선택한 제목으로 커서를 이동합니다.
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
		if( m_nBarID != 0 && pInfo->nID == m_nBarID ){   // 이 이벤트는 모든 바에 대해 보내짐
			WriteProfileInt( L"Position", pInfo->iPos );
			WriteProfileInt( L"Open", ( pInfo->dwFlags & CLOSED_FRAME_WINDOW ) != 0 );
			m_hwndBar = m_hwndList = NULL;   // EmEditor가 창을 소멸시켰음
			m_nBarID = 0;
		}
	}
	if( nEvent & EVENT_CLOSE_FRAME ){
		if( m_nBarID != 0 ){   // 플러그 인이 언로드되는 중입니다
			Editor_CustomBarClose( m_hWnd, m_nBarID );
			WriteProfileInt( L"Open", TRUE );   // 플러그 인이 다시 로드되면 바를 다시 엽니다
		}
		UnregisterClass( L"MyPluginBar", EEGetInstanceHandle() );   // 다른 창에 바가 남아 있으면 실패하지만 문제없음
	}
	if( m_nBarID != 0 && ( nEvent & ( EVENT_CHANGE | EVENT_DOC_SEL_CHANGED | EVENT_FILE_OPENED ) ) ){
		m_bUpdate = true;   // EmEditor가 유휴 상태일 때 목록을 다시 만듦
	}
	if( m_nBarID != 0 && m_bUpdate && ( nEvent & EVENT_IDLE ) ){
		m_bUpdate = false;
		FillList( hwndView );
	}
}
```

## 작동 방식

1. `OpenBar`는 목록이 있는 창을 만들고 [`Editor_CustomBarOpen`](../macro/editor_custombaropen)으로 EmEditor에 전달합니다. EmEditor는 이 창을 모음 안에 넣고 크기를 조정합니다.
2. 텍스트가 변경되면 `OnEvents`는 `m_bUpdate`만 설정합니다. 목록은 `EVENT_IDLE`이 발생할 때 다시 만들므로 입력이 느려지지 않습니다.
3. 모음이 닫히면 EmEditor는 플러그 인의 창을 소멸시키고 `EVENT_CUSTOM_BAR_CLOSED`를 보냅니다. 이 이벤트는 다른 플러그 인의 모음에 대해서도 보내지므로 ID를 비교하십시오.
4. 모음의 위치는 저장됩니다. 창을 닫을 때 모음이 열려 있었으면 다음에도 모음이 열립니다.

## 키보드

EmEditor는 많은 키를 플러그 인의 창보다 먼저 바로 가기 키로 처리합니다. 모음에서 키를 먼저 처리하려면 `PreTranslateMessage` 함수를 추가하십시오.

```cpp
BOOL CMyFrame::PreTranslateMessage( HWND hwndView, MSG* pMsg )
{
	if( pMsg->message == WM_KEYDOWN && pMsg->hwnd == m_hwndList ){
		if( pMsg->wParam == VK_ESCAPE ){
			Editor_ExecCommand( m_hWnd, EEID_ACTIVE_PANE );   // 텍스트로 돌아감
			return TRUE;
		}
	}
	if( m_hwndBar != NULL && IsDialogMessage( m_hwndBar, pMsg ) )  return TRUE;
	return FALSE;
}
```

클래스에서 비어 있는 `PreTranslateMessage`를 제거하고 이 함수를 선언하십시오. 이 함수는 모든 키에 대해 호출되므로 모음에서 사용하는 키에만 TRUE를 반환하십시오.

## 참조

- [CUSTOM\_BAR\_INFO](../structure/custom_bar_info)
- [CUSTOM\_BAR\_CLOSE\_INFO](../structure/custom_bar_close_info)
- [사용자 지정 도구 모음 (튜토리얼)](toolbar)
- [이벤트 처리 (튜토리얼)](events)
- [어두운 모드와 고해상도 (튜토리얼)](dark_mode)
- [사용자 지정 모음에 웹 페이지 표시 (튜토리얼)](web_bar)
