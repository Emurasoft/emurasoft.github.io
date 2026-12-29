# 自訂工具列 (教學)

外掛程式在外掛程式工具列上有一個按鈕。如果一個按鈕不夠，外掛程式也可以開啟自己的工具列。此範例會顯示包含兩個按鈕的工具列，這兩個按鈕可以將選取的文字轉換為大寫或小寫。 {{win}}

## 類別

請將下列幾行加入 `MyPlugin.h` 中的類別：

```cpp
HWND m_hwndTool = NULL;
UINT m_nToolbarID = 0;
void OpenToolbar();
void OnButton( int nID );
```

在 `MyPlugin.h` 的頂端加入 `#include <commctrl.h>`，並在另一個 `#pragma` 行的下方加入 `#pragma comment( lib, "comctl32.lib" )`。

## 程式碼

```cpp
static LRESULT CALLBACK ToolProc( HWND hwnd, UINT msg, WPARAM wParam, LPARAM lParam, UINT_PTR nID, DWORD_PTR dwRef )
{
	if( msg == WM_COMMAND ){
		CMyFrame* pFrame = (CMyFrame*)dwRef;
		pFrame->OnButton( LOWORD( wParam ) );
		return 0;
	}
	if( msg == WM_NCDESTROY )  RemoveWindowSubclass( hwnd, ToolProc, nID );
	return DefSubclassProc( hwnd, msg, wParam, lParam );
}

void CMyFrame::OpenToolbar()
{
	m_hwndTool = CreateWindowEx( 0, L"STATIC", NULL, WS_CHILD | WS_VISIBLE | WS_CLIPCHILDREN, 0, 0, 170, 24, m_hWnd, NULL, EEGetInstanceHandle(), NULL );
	if( m_hwndTool == NULL )  return;
	LPCWSTR aText[] = { L"Upper", L"Lower" };
	for( int i = 0; i < _countof( aText ); i++ ){
		HWND hwndButton = CreateWindow( L"BUTTON", aText[i], WS_CHILD | WS_VISIBLE, i * 80, 0, 76, 24, m_hwndTool, (HMENU)(INT_PTR)( i + 1 ), EEGetInstanceHandle(), NULL );
		SendMessage( hwndButton, WM_SETFONT, (WPARAM)GetStockObject( DEFAULT_GUI_FONT ), FALSE );
	}
	SetWindowSubclass( m_hwndTool, ToolProc, 1, (DWORD_PTR)this );

	TOOLBAR_INFO tbi = { 0 };
	tbi.cbSize = sizeof( tbi );
	tbi.nMask = TIM_CLIENT | TIM_TITLE | TIM_STYLE | TIM_MINCHILD | TIM_CX | TIM_CXIDEAL | TIM_BAND | TIM_PLUG_IN_CMD_ID;
	tbi.hwndClient = m_hwndTool;
	tbi.pszTitle = L"My Toolbar";
	tbi.fStyle = RBBS_GRIPPERALWAYS;
	tbi.cxMinChild = tbi.cx = tbi.cxIdeal = 170;
	tbi.cyMinChild = 24;
	tbi.nBand = (UINT)-1;
	tbi.wPlugInCmdID = EEGetCmdID();
	m_nToolbarID = Editor_ToolbarOpen( m_hWnd, &tbi );
	if( m_nToolbarID == 0 ){
		DestroyWindow( m_hwndTool );
		m_hwndTool = NULL;
	}
}

void CMyFrame::OnButton( int nID )
{
	if( nID == 1 )  Editor_ExecCommand( m_hWnd, EEID_MAKE_UPPER );
	if( nID == 2 )  Editor_ExecCommand( m_hWnd, EEID_MAKE_LOWER );
	SetFocus( m_hWnd );
}

void CMyFrame::OnCommand( HWND hwndView )
{
	if( m_nToolbarID == 0 )  OpenToolbar();
	else Editor_ToolbarClose( m_hWnd, m_nToolbarID );
}

BOOL CMyFrame::QueryStatus( HWND hwndView, LPBOOL pbChecked )
{
	*pbChecked = ( m_nToolbarID != 0 );
	return TRUE;
}

void CMyFrame::OnEvents( HWND hwndView, UINT nEvent, LPARAM lParam )
{
	if( nEvent & EVENT_TOOLBAR_CLOSED ){
		const TOOLBAR_INFO* pInfo = (const TOOLBAR_INFO*)lParam;
		if( m_nToolbarID != 0 && pInfo->nID == m_nToolbarID ){
			m_nToolbarID = 0;
			DestroyWindow( m_hwndTool );   // EmEditor 不會終結它
			m_hwndTool = NULL;
		}
	}
	if( ( nEvent & EVENT_CLOSE_FRAME ) && m_nToolbarID != 0 ){
		Editor_ToolbarClose( m_hWnd, m_nToolbarID );   // 正在卸載外掛程式；這會傳送 EVENT_TOOLBAR_CLOSED
	}
}
```

工具列的視窗可以包含任何控制項，例如文字方塊或清單。與[自訂列](custom_bar)不同，工具列關閉時，EmEditor 不會終結視窗，必須由外掛程式自行終結。

## 另請參閱

- [Editor\_ToolbarOpen](../macro/editor_toolbaropen)
- [TOOLBAR\_INFO](../structure/toolbar_info)
- [名稱、圖示和功能表文字 (教學)](appearance)
- [在一個外掛程式中提供多個命令 (教學)](several_commands)
