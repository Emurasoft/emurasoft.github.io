# 深色模式和高解析度 (教學)

外掛程式自行繪製的視窗必須使用 EmEditor 的顏色，而且在高解析度的監視器上也必須夠大。 {{win}}

## 使用正確顏色的自訂列

以下範例會開啟顯示行數的[自訂列](custom_bar)。它使用與其他列相同的顏色，而且文字的高度一律是 9 點。

```cpp
static LRESULT CALLBACK InfoProc( HWND hwnd, UINT msg, WPARAM wParam, LPARAM lParam )
{
	CMyFrame* pFrame = (CMyFrame*)GetWindowLongPtr( hwnd, GWLP_USERDATA );
	if( pFrame != NULL ){
		switch( msg ){
		case WM_ERASEBKGND:
			return TRUE;   // WM_PAINT 會填滿視窗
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

	// 在 96 dpi 時為 9 點和 8 像素，在解析度較高的監視器上會更大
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
		InvalidateRect( m_hwndBar, NULL, FALSE );   // 重新繪製：文字、主題或解析度已變更
	}
	if( nEvent & EVENT_CLOSE_FRAME ){
		if( m_nBarID != 0 )  Editor_CustomBarClose( m_hWnd, m_nBarID );   // 正在卸載外掛程式
		UnregisterClass( L"MyPluginInfo", EEGetInstanceHandle() );
	}
}
```

請將下列幾行加入類別：

```cpp
HWND m_hwndBar = NULL;
UINT m_nBarID = 0;
void OnPaint( HWND hwnd );
```

在 `enum` 中，將 `_USE_CUSTOM_BAR` 變更為 `TRUE`。

- `EI_GET_BAR_TEXT_COLOR` 和 `EI_GET_BAR_BACK_COLOR` 會傳回目前主題的顏色。
- `EI_GET_DPI` 會傳回監視器的解析度：100% 時為 96，150% 時為 144，200% 時為 192。請將所有以像素為單位的大小乘以此值，再除以 96。
- 視窗移動到不同解析度的監視器時，或使用者選擇其他語言時，會傳送 `EVENT_UI_CHANGED`。設定變更時，會傳送 `EVENT_CONFIG_CHANGED`。在這兩種情況下，請重新繪製視窗。

## 對話方塊和標準控制項

標準控制項會自行繪製。使用 `EI_WM_INITDIALOG`、`EI_WM_CTLCOLOR` 和 `EI_WM_THEMECHANGED` 時，EmEditor 可以為這些控制項套用深色。如需說明，請參閱[屬性的對話方塊 (教學)](dialog)。對於清單檢視，請使用 `EI_INIT_LISTVIEW`。

## 檢查是否為很暗模式

如果您有兩組圖示，就需要知道應該使用哪一組。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const bool bDark = Editor_Info( hwndView, EI_IS_VERY_DARK, 0 ) == TRUE;   // 在舊版 Windows 中為 NOT_SUPPORTED
	Editor_SetStatusW( hwndView, bDark ? L"Dark" : L"Light" );
}
```

## 另請參閱

- [自訂列 (教學)](custom_bar)
- [屬性的對話方塊 (教學)](dialog)
- [Editor\_Info](../macro/editor_info)
- [Editor\_GetColor](../macro/editor_getcolor)
