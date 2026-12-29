# 어두운 모드와 고해상도 (튜토리얼)

플러그 인이 직접 그리는 창은 EmEditor의 색을 사용해야 하며, 고해상도 모니터에서도 충분히 커야 합니다. {{win}}

## 알맞은 색의 모음을 만들려면

다음 예시는 줄 수를 표시하는 [사용자 지정 모음](custom_bar)을 엽니다. 이 모음은 다른 모음과 같은 색을 사용하며, 텍스트의 크기는 항상 9포인트입니다.

```cpp
static LRESULT CALLBACK InfoProc( HWND hwnd, UINT msg, WPARAM wParam, LPARAM lParam )
{
	CMyFrame* pFrame = (CMyFrame*)GetWindowLongPtr( hwnd, GWLP_USERDATA );
	if( pFrame != NULL ){
		switch( msg ){
		case WM_ERASEBKGND:
			return TRUE;   // WM_PAINT에서 창을 채움
		case WM_PAINT:
			pFrame->OnPaint( hwnd );
			return 0;
		case WM_SIZE:
			InvalidateRect( hwnd, NULL, FALSE );
			return 0;
		}
	}
	return DefWindowProc( hwnd, msg, wParam, lParam );
}

void CMyFrame::OnPaint( HWND hwnd )
{
	const COLORREF clrText = (COLORREF)Editor_Info( m_hWnd, EI_GET_BAR_TEXT_COLOR, 0 );
	const COLORREF clrBack = (COLORREF)Editor_Info( m_hWnd, EI_GET_BAR_BACK_COLOR, 0 );
	const int nDpi = (int)Editor_Info( m_hWnd, EI_GET_DPI, 0 );

	// 96dpi에서 9포인트와 8픽셀이며, 해상도가 더 높은 모니터에서는 더 큼
	const HFONT hFont = CreateFontW( -MulDiv( 9, nDpi, 72 ), 0, 0, 0, FW_NORMAL, FALSE, FALSE, FALSE, DEFAULT_CHARSET, 0, 0, CLEARTYPE_QUALITY, 0, L"Segoe UI" );
	const int nMargin = MulDiv( 8, nDpi, 96 );

	PAINTSTRUCT ps;
	const HDC hdc = BeginPaint( hwnd, &ps );
	RECT rc;
	GetClientRect( hwnd, &rc );
	const HBRUSH hbr = CreateSolidBrush( clrBack );
	FillRect( hdc, &rc, hbr );
	DeleteObject( hbr );

	WCHAR sz[100];
	swprintf_s( sz, L"Lines: %Iu", Editor_GetLines( m_hWnd, POS_LOGICAL_W ) );
	const HGDIOBJ hOldFont = SelectObject( hdc, hFont );
	SetTextColor( hdc, clrText );
	SetBkMode( hdc, TRANSPARENT );
	InflateRect( &rc, -nMargin, -nMargin );
	DrawTextW( hdc, sz, -1, &rc, DT_LEFT | DT_TOP | DT_NOPREFIX );
	SelectObject( hdc, hOldFont );
	EndPaint( hwnd, &ps );
	DeleteObject( hFont );
}

void CMyFrame::OnCommand( HWND hwndView )
{
	if( m_nBarID != 0 ){
		Editor_CustomBarClose( m_hWnd, m_nBarID );
		return;
	}
	WNDCLASS wc = { 0 };
	wc.lpfnWndProc = InfoProc;
	wc.hInstance = EEGetInstanceHandle();
	wc.hCursor = LoadCursor( NULL, IDC_ARROW );
	wc.lpszClassName = L"MyPluginInfo";
	RegisterClass( &wc );
	m_hwndBar = CreateWindow( wc.lpszClassName, NULL, WS_CHILD | WS_VISIBLE, 0, 0, 0, 0, m_hWnd, NULL, wc.hInstance, NULL );
	if( m_hwndBar == NULL )  return;
	SetWindowLongPtr( m_hwndBar, GWLP_USERDATA, (LONG_PTR)this );

	CUSTOM_BAR_INFO cbi = { 0 };
	cbi.cbSize = sizeof( cbi );
	cbi.hwndClient = m_hwndBar;
	cbi.pszTitle = L"Information";
	cbi.iPos = CUSTOM_BAR_LEFT;
	m_nBarID = Editor_CustomBarOpen( m_hWnd, &cbi );
	if( m_nBarID == 0 ){
		DestroyWindow( m_hwndBar );
		m_hwndBar = NULL;
	}
}

void CMyFrame::OnEvents( HWND hwndView, UINT nEvent, LPARAM lParam )
{
	if( nEvent & EVENT_CUSTOM_BAR_CLOSED ){
		const CUSTOM_BAR_CLOSE_INFO* pInfo = (const CUSTOM_BAR_CLOSE_INFO*)lParam;
		if( m_nBarID != 0 && pInfo->nID == m_nBarID ){
			m_hwndBar = NULL;
			m_nBarID = 0;
		}
	}
	if( m_hwndBar != NULL && ( nEvent & ( EVENT_CHANGE | EVENT_DOC_SEL_CHANGED | EVENT_CONFIG_CHANGED | EVENT_UI_CHANGED ) ) ){
		InvalidateRect( m_hwndBar, NULL, FALSE );   // 다시 그리기: 텍스트, 테마 또는 해상도가 변경되었음
	}
	if( nEvent & EVENT_CLOSE_FRAME ){
		if( m_nBarID != 0 )  Editor_CustomBarClose( m_hWnd, m_nBarID );   // 플러그 인이 언로드되는 중입니다
		UnregisterClass( L"MyPluginInfo", EEGetInstanceHandle() );
	}
}
```

클래스에 다음 줄을 추가합니다.

```cpp
HWND m_hwndBar = NULL;
UINT m_nBarID = 0;
void OnPaint( HWND hwnd );
```

`enum`에서 `_USE_CUSTOM_BAR`를 `TRUE`로 변경합니다.

- `EI_GET_BAR_TEXT_COLOR`와 `EI_GET_BAR_BACK_COLOR`는 현재 테마의 색을 반환합니다.
- `EI_GET_DPI`는 모니터의 해상도를 반환합니다. 100%이면 96, 150%이면 144, 200%이면 192입니다. 픽셀 단위의 모든 크기에 이 값을 곱하고 96으로 나누십시오.
- `EVENT_UI_CHANGED`는 창이 해상도가 다른 모니터로 이동하거나 사용자가 다른 언어를 선택하면 발생합니다. `EVENT_CONFIG_CHANGED`는 설정이 변경되면 발생합니다. 두 경우 모두 창을 다시 그리십시오.

## 대화 상자와 표준 컨트롤

표준 컨트롤은 스스로 그려집니다. `EI_WM_INITDIALOG`, `EI_WM_CTLCOLOR`, `EI_WM_THEMECHANGED`를 사용하면 EmEditor가 표준 컨트롤에 어두운 색을 적용합니다. 방법은 [속성 대화 상자 (튜토리얼)](dialog)에 있습니다. 목록 보기에는 `EI_INIT_LISTVIEW`를 사용하십시오.

## 매우 어두운 모드인지 확인하려면

아이콘이 두 세트 있으면 어느 쪽을 사용할지 알아야 합니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const bool bDark = Editor_Info( hwndView, EI_IS_VERY_DARK, 0 ) == TRUE;   // 이전 버전의 Windows에서는 NOT_SUPPORTED
	Editor_SetStatusW( hwndView, bDark ? L"Dark" : L"Light" );
}
```

## 참조

- [사용자 지정 모음 (튜토리얼)](custom_bar)
- [속성 대화 상자 (튜토리얼)](dialog)
- [Editor\_Info](../macro/editor_info)
- [Editor\_GetColor](../macro/editor_getcolor)
