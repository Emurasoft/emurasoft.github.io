# Dark Mode and High Resolutions (Tutorial)

A window that a plug-in draws itself must use the colors of EmEditor, and it must be large enough on a monitor with a high resolution. {{win}}

## A Bar with the Right Colors

The following example opens a [custom bar](custom_bar) that shows the number of lines. It uses the colors of the other bars, and its text is always 9 points high.

```cpp
static LRESULT CALLBACK InfoProc( HWND hwnd, UINT msg, WPARAM wParam, LPARAM lParam )
{
	CMyFrame* pFrame = (CMyFrame*)GetWindowLongPtr( hwnd, GWLP_USERDATA );
	if( pFrame != NULL ){
		switch( msg ){
		case WM_ERASEBKGND:
			return TRUE;   // WM_PAINT fills the window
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

	// 9 points and 8 pixels at 96 dpi, larger on a monitor with a higher resolution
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
		InvalidateRect( m_hwndBar, NULL, FALSE );   // draw again: the text, the theme, or the resolution was changed
	}
	if( nEvent & EVENT_CLOSE_FRAME ){
		if( m_nBarID != 0 )  Editor_CustomBarClose( m_hWnd, m_nBarID );   // the plug-in is being unloaded
		UnregisterClass( L"MyPluginInfo", EEGetInstanceHandle() );
	}
}
```

Add these lines to the class:

```cpp
HWND m_hwndBar = NULL;
UINT m_nBarID = 0;
void OnPaint( HWND hwnd );
```

In `enum`, change `_USE_CUSTOM_BAR` to `TRUE`.

- `EI_GET_BAR_TEXT_COLOR` and `EI_GET_BAR_BACK_COLOR` return the colors of the present theme.
- `EI_GET_DPI` returns the resolution of the monitor: 96 at 100%, 144 at 150%, and 192 at 200%. Multiply all sizes in pixels by this value, and divide them by 96.
- `EVENT_UI_CHANGED` comes when the window moves to a monitor with another resolution, or when the user selects another language. `EVENT_CONFIG_CHANGED` comes when the settings are changed. Draw the window again in both cases.

## Dialog Boxes and Standard Controls

Standard controls draw themselves. EmEditor can give them dark colors with `EI_WM_INITDIALOG`, `EI_WM_CTLCOLOR`, and `EI_WM_THEMECHANGED`. [Dialog Box for the Properties (Tutorial)](dialog) shows this. For a list view, use `EI_INIT_LISTVIEW`.

## Check for the Very Dark Mode

If you have two sets of icons, you need to know which one to use.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const bool bDark = Editor_Info( hwndView, EI_IS_VERY_DARK, 0 ) == TRUE;   // NOT_SUPPORTED in old versions of Windows
	Editor_SetStatusW( hwndView, bDark ? L"Dark" : L"Light" );
}
```

## See Also

- [Custom Bar (Tutorial)](custom_bar)
- [Dialog Box for the Properties (Tutorial)](dialog)
- [Editor\_Info](../macro/editor_info)
- [Editor\_GetColor](../macro/editor_getcolor)
