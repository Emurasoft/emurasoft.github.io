# 自定义分栏 (教程)

自定义分栏是 EmEditor 窗口内的插件窗口，与[大纲栏](../../cmd/view/outline_bar)类似。用户可以将它移动到另一侧，也可以将它关闭。此示例列出以 `# ` 开头的行。当用户点击列表中的某一行时，光标会移动到该行。 {{win}}

## 类

在 `MyPlugin.h` 中，将 `_USE_CUSTOM_BAR` 更改为 TRUE。这样，EmEditor 会将该插件与其他分栏列在一起。将以下行添加到类中：

```cpp
HWND m_hwndBar = NULL;
HWND m_hwndList = NULL;
UINT m_nBarID = 0;
bool m_bUpdate = false;
void OpenBar( HWND hwndView );
void FillList( HWND hwndView );
void OnSelChange();
```

## 代码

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

// 创建窗口，并将其交给 EmEditor。
void CMyFrame::OpenBar( HWND hwndView )
{
	WNDCLASS wc = { 0 };
	wc.lpfnWndProc = BarProc;
	wc.hInstance = EEGetInstanceHandle();
	wc.hCursor = LoadCursor( NULL, IDC_ARROW );
	wc.lpszClassName = L"MyPluginBar";
	RegisterClass( &wc );   // 如果该类已注册则会失败，但这没有问题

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

// 列出以 "# " 开头的行。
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

// 将光标移动到用户选择的标题。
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
		if( m_nBarID != 0 && pInfo->nID == m_nBarID ){   // 所有分栏都会发送此事件
			WriteProfileInt( L"Position", pInfo->iPos );
			WriteProfileInt( L"Open", ( pInfo->dwFlags & CLOSED_FRAME_WINDOW ) != 0 );
			m_hwndBar = m_hwndList = NULL;   // EmEditor 已销毁该窗口
			m_nBarID = 0;
		}
	}
	if( nEvent & EVENT_CLOSE_FRAME ){
		if( m_nBarID != 0 ){   // 正在卸载插件
			Editor_CustomBarClose( m_hWnd, m_nBarID );
			WriteProfileInt( L"Open", TRUE );   // 重新加载插件时，再次打开该栏
		}
		UnregisterClass( L"MyPluginBar", EEGetInstanceHandle() );   // 如果其他窗口仍有该分栏则会失败，但这没有问题
	}
	if( m_nBarID != 0 && ( nEvent & ( EVENT_CHANGE | EVENT_DOC_SEL_CHANGED | EVENT_FILE_OPENED ) ) ){
		m_bUpdate = true;   // EmEditor 空闲时会重新生成列表
	}
	if( m_nBarID != 0 && m_bUpdate && ( nEvent & EVENT_IDLE ) ){
		m_bUpdate = false;
		FillList( hwndView );
	}
}
```

## 工作原理

1. `OpenBar` 创建一个带有列表的窗口，并用 [`Editor_CustomBarOpen`](../macro/editor_custombaropen) 将其交给 EmEditor。EmEditor 会将该窗口放入分栏，并调整其大小。
2. 文本更改时，`OnEvents` 只设置 `m_bUpdate`。发生 `EVENT_IDLE` 时才会重新生成列表，因此键入时不会变慢。
3. 分栏关闭时，EmEditor 会销毁你的窗口，并发送 `EVENT_CUSTOM_BAR_CLOSED`。其他插件的分栏关闭时也会发送该事件，因此请比较 ID。
4. 分栏的位置会被保存。如果关闭 EmEditor 窗口时分栏处于打开状态，下次会再次打开它。

## 键盘

EmEditor 会在你的窗口收到按键之前，将许多按键作为快捷键处理。要先在分栏中处理按键，请添加函数 `PreTranslateMessage`：

```cpp
BOOL CMyFrame::PreTranslateMessage( HWND hwndView, MSG* pMsg )
{
	if( pMsg->message == WM_KEYDOWN && pMsg->hwnd == m_hwndList ){
		if( pMsg->wParam == VK_ESCAPE ){
			Editor_ExecCommand( m_hWnd, EEID_ACTIVE_PANE );   // 返回到文本
			return TRUE;
		}
	}
	if( m_hwndBar != NULL && IsDialogMessage( m_hwndBar, pMsg ) )  return TRUE;
	return FALSE;
}
```

在类中，删除空的 `PreTranslateMessage`，并声明此函数。每次按键时都会调用该函数，因此请只对分栏所用的按键返回 TRUE。

## 另请参阅

- [CUSTOM\_BAR\_INFO](../structure/custom_bar_info)
- [CUSTOM\_BAR\_CLOSE\_INFO](../structure/custom_bar_close_info)
- [自定义工具栏 (教程)](toolbar)
- [响应事件 (教程)](events)
- [深色模式和高分辨率 (教程)](dark_mode)
- [自定义分栏中的网页 (教程)](web_bar)
