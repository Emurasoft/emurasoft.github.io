# ダーク モードと高解像度に対応する (チュートリアル)

プラグインで描画するウィンドウは、EmEditor と同じ色を使用し、解像度の高いモニターでも十分な大きさで表示する必要があります。 {{win}}

## 適切な色のバーを表示する

次の例では、行数を表示する[カスタム バー](custom_bar)を開きます。ほかのバーと同じ色を使用し、文字の高さは常に 9 ポイントです。

```cpp
static LRESULT CALLBACK InfoProc( HWND hwnd, UINT msg, WPARAM wParam, LPARAM lParam )
{
	CMyFrame* pFrame = (CMyFrame*)GetWindowLongPtr( hwnd, GWLP_USERDATA );
	if( pFrame != NULL ){
		switch( msg ){
		case WM_ERASEBKGND:
			return TRUE;   // WM_PAINT でウィンドウを塗りつぶす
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

	// 96 dpi で 9 ポイントと 8 ピクセル。解像度の高いモニターではそれより大きくなる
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
		InvalidateRect( m_hwndBar, NULL, FALSE );   // 再描画する: 文字列、テーマ、または解像度が変更された
	}
	if( nEvent & EVENT_CLOSE_FRAME ){
		if( m_nBarID != 0 )  Editor_CustomBarClose( m_hWnd, m_nBarID );   // プラグインがアンロードされる
		UnregisterClass( L"MyPluginInfo", EEGetInstanceHandle() );
	}
}
```

クラスに次の行を追加します。

```cpp
HWND m_hwndBar = NULL;
UINT m_nBarID = 0;
void OnPaint( HWND hwnd );
```

`enum` で、`_USE_CUSTOM_BAR` を `TRUE` に変更します。

- `EI_GET_BAR_TEXT_COLOR` と `EI_GET_BAR_BACK_COLOR` は、現在のテーマの色を返します。
- `EI_GET_DPI` は、モニターの解像度を返します。100% では 96、150% では 144、200% では 192 です。ピクセル単位のすべてのサイズに、この値を掛けて 96 で割ってください。
- `EVENT_UI_CHANGED` は、解像度の異なるモニターにウィンドウが移動した時や、ユーザーが別の言語を選択した時に発生します。`EVENT_CONFIG_CHANGED` は、設定が変更された時に発生します。どちらの場合も、ウィンドウを再描画してください。

## ダイアログ ボックスと標準コントロール

標準コントロールは、コントロール自体が描画を行います。`EI_WM_INITDIALOG`、`EI_WM_CTLCOLOR`、`EI_WM_THEMECHANGED` を使用すると、EmEditor が標準コントロールを暗い色にします。[プロパティのダイアログ ボックスを作成する (チュートリアル)](dialog)に例があります。リスト ビューには、`EI_INIT_LISTVIEW` を使用します。

## 非常に暗いモードかどうかを調べる

2 組のアイコンを用意する場合は、どちらを使用するかを判断する必要があります。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const bool bDark = Editor_Info( hwndView, EI_IS_VERY_DARK, 0 ) == TRUE;   // 古いバージョンの Windows では NOT_SUPPORTED
	Editor_SetStatusW( hwndView, bDark ? L"Dark" : L"Light" );
}
```

## 関連項目

- [カスタム バーを作成する (チュートリアル)](custom_bar)
- [プロパティのダイアログ ボックスを作成する (チュートリアル)](dialog)
- [Editor\_Info](../macro/editor_info)
- [Editor\_GetColor](../macro/editor_getcolor)
