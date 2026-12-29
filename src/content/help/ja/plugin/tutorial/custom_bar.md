# カスタム バーを作成する (チュートリアル)

カスタム バーは、[アウトライン バー](../../cmd/view/outline_bar)のように、EmEditor のウィンドウの中に表示されるプラグインのウィンドウです。ユーザーは、別の側に移動したり、閉じたりできます。次の例では、`# ` で始まる行の一覧を表示します。一覧の行をクリックすると、カーソルがその行に移動します。 {{win}}

## クラス

`MyPlugin.h` で、`_USE_CUSTOM_BAR` を TRUE に変更します。これにより、EmEditor がこのプラグインをほかのバーと一緒に一覧に表示します。クラスに次の行を追加します。

```cpp
HWND m_hwndBar = NULL;
HWND m_hwndList = NULL;
UINT m_nBarID = 0;
bool m_bUpdate = false;
void OpenBar( HWND hwndView );
void FillList( HWND hwndView );
void OnSelChange();
```

## コード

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

// ウィンドウを作成し、EmEditor に渡す。
void CMyFrame::OpenBar( HWND hwndView )
{
	WNDCLASS wc = { 0 };
	wc.lpfnWndProc = BarProc;
	wc.hInstance = EEGetInstanceHandle();
	wc.hCursor = LoadCursor( NULL, IDC_ARROW );
	wc.lpszClassName = L"MyPluginBar";
	RegisterClass( &wc );   // クラスが既に登録されていると失敗するが、問題ない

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

// "# " で始まる行の一覧を表示する。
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

// ユーザーが選択した見出しにカーソルを移動する。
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
		if( m_nBarID != 0 && pInfo->nID == m_nBarID ){   // このイベントはすべてのバーに対して送られる
			WriteProfileInt( L"Position", pInfo->iPos );
			WriteProfileInt( L"Open", ( pInfo->dwFlags & CLOSED_FRAME_WINDOW ) != 0 );
			m_hwndBar = m_hwndList = NULL;   // ウィンドウは EmEditor が破棄した
			m_nBarID = 0;
		}
	}
	if( nEvent & EVENT_CLOSE_FRAME ){
		if( m_nBarID != 0 ){   // プラグインがアンロードされる
			Editor_CustomBarClose( m_hWnd, m_nBarID );
			WriteProfileInt( L"Open", TRUE );   // プラグインが再び読み込まれたら、バーをもう一度開く
		}
		UnregisterClass( L"MyPluginBar", EEGetInstanceHandle() );   // 別のウィンドウでバーが開いていると失敗するが、問題ない
	}
	if( m_nBarID != 0 && ( nEvent & ( EVENT_CHANGE | EVENT_DOC_SEL_CHANGED | EVENT_FILE_OPENED ) ) ){
		m_bUpdate = true;   // 一覧は EmEditor のアイドル時に更新する
	}
	if( m_nBarID != 0 && m_bUpdate && ( nEvent & EVENT_IDLE ) ){
		m_bUpdate = false;
		FillList( hwndView );
	}
}
```

## コードの動作

1. `OpenBar` は、一覧を含むウィンドウを作成し、[`Editor_CustomBarOpen`](../macro/editor_custombaropen) で EmEditor に渡します。EmEditor は、そのウィンドウをバーの中に配置し、サイズを変更します。
2. 文書の内容が変更された時、`OnEvents` は `m_bUpdate` を設定するだけです。一覧は `EVENT_IDLE` が発生した時に更新されるため、文字の入力は遅くなりません。
3. バーが閉じられると、EmEditor はプラグインのウィンドウを破棄し、`EVENT_CUSTOM_BAR_CLOSED` を送ります。このイベントは、ほかのプラグインのバーに対しても送られるため、ID を比較してください。
4. バーの位置は保存されます。ウィンドウを閉じた時にバーが開いていた場合は、次回もバーが開きます。

## キーボード

EmEditor は、多くのキーを、プラグインのウィンドウに届く前にショートカット キーとして処理します。バーの中のキーを先に処理するには、`PreTranslateMessage` 関数を追加します。

```cpp
BOOL CMyFrame::PreTranslateMessage( HWND hwndView, MSG* pMsg )
{
	if( pMsg->message == WM_KEYDOWN && pMsg->hwnd == m_hwndList ){
		if( pMsg->wParam == VK_ESCAPE ){
			Editor_ExecCommand( m_hWnd, EEID_ACTIVE_PANE );   // 文書に戻る
			return TRUE;
		}
	}
	if( m_hwndBar != NULL && IsDialogMessage( m_hwndBar, pMsg ) )  return TRUE;
	return FALSE;
}
```

クラスから空の `PreTranslateMessage` を削除し、代わりにこの関数を宣言します。この関数はすべてのキーに対して呼び出されるため、自分のバーで使用するキーの場合だけ TRUE を返してください。

## 関連項目

- [CUSTOM\_BAR\_INFO](../structure/custom_bar_info)
- [CUSTOM\_BAR\_CLOSE\_INFO](../structure/custom_bar_close_info)
- [カスタム ツール バーを作成する (チュートリアル)](toolbar)
- [イベントに応答する (チュートリアル)](events)
- [ダーク モードと高解像度に対応する (チュートリアル)](dark_mode)
- [カスタム バーに Web ページを表示する (チュートリアル)](web_bar)
