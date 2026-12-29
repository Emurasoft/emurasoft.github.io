# 深色模式和高分辨率 (教程)

由插件自己绘制的窗口必须使用 EmEditor 的颜色，并且在高分辨率的显示器上必须足够大。 {{win}}

## 颜色正确的分栏

下面的示例打开一个显示行数的[自定义分栏](custom_bar)。它使用与其他分栏相同的颜色，文本的大小始终为 9 磅。

```cpp
static LRESULT CALLBACK InfoProc( HWND hwnd, UINT msg, WPARAM wParam, LPARAM lParam )
{
	CMyFrame* pFrame = (CMyFrame*)GetWindowLongPtr( hwnd, GWLP_USERDATA );
	if( pFrame != NULL ){
		switch( msg ){
		case WM_ERASEBKGND:
			return TRUE;   // 由 WM_PAINT 填充窗口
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

	// 96 dpi 时为 9 磅和 8 像素，在分辨率更高的显示器上会更大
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
		InvalidateRect( m_hwndBar, NULL, FALSE );   // 重新绘制：文本、主题或分辨率已更改
	}
	if( nEvent & EVENT_CLOSE_FRAME ){
		if( m_nBarID != 0 )  Editor_CustomBarClose( m_hWnd, m_nBarID );   // 正在卸载插件
		UnregisterClass( L"MyPluginInfo", EEGetInstanceHandle() );
	}
}
```

将以下行添加到类中：

```cpp
HWND m_hwndBar = NULL;
UINT m_nBarID = 0;
void OnPaint( HWND hwnd );
```

在 `enum` 中，将 `_USE_CUSTOM_BAR` 更改为 `TRUE`。

- `EI_GET_BAR_TEXT_COLOR` 和 `EI_GET_BAR_BACK_COLOR` 返回当前主题的颜色。
- `EI_GET_DPI` 返回显示器的分辨率：100% 时为 96，150% 时为 144，200% 时为 192。请将所有以像素为单位的大小乘以该值，再除以 96。
- 窗口移动到分辨率不同的显示器时，或用户选择其他语言时，会发生 `EVENT_UI_CHANGED`。更改设置时，会发生 `EVENT_CONFIG_CHANGED`。在这两种情况下，请重新绘制窗口。

## 对话框和标准控件

标准控件会自行绘制。通过 `EI_WM_INITDIALOG`、`EI_WM_CTLCOLOR` 和 `EI_WM_THEMECHANGED`，EmEditor 可以使它们采用深色。具体方法请参阅[属性对话框 (教程)](dialog)。对于列表视图，请使用 `EI_INIT_LISTVIEW`。

## 检查是否为极深色模式

如果你有两套图标，就需要知道应该使用哪一套。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const bool bDark = Editor_Info( hwndView, EI_IS_VERY_DARK, 0 ) == TRUE;   // 在旧版本的 Windows 中为 NOT_SUPPORTED
	Editor_SetStatusW( hwndView, bDark ? L"Dark" : L"Light" );
}
```

## 另请参阅

- [自定义分栏 (教程)](custom_bar)
- [属性对话框 (教程)](dialog)
- [Editor\_Info](../macro/editor_info)
- [Editor\_GetColor](../macro/editor_getcolor)
