# 自定义工具栏 (教程)

插件在插件工具栏上有一个按钮。如果一个按钮不够用，插件还可以打开自己的工具栏。此示例显示一个带有两个按钮的工具栏，这两个按钮将所选文本转换为大写或小写。 {{win}}

## 类

将以下行添加到 `MyPlugin.h` 的类中：

```cpp
HWND m_hwndTool = NULL;
UINT m_nToolbarID = 0;
void OpenToolbar();
void OnButton( int nID );
```

在 `MyPlugin.h` 的顶部添加 `#include <commctrl.h>`，并在另一个 `#pragma` 行的下方添加 `#pragma comment( lib, "comctl32.lib" )`。

## 代码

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
			DestroyWindow( m_hwndTool );   // EmEditor 不会销毁它
			m_hwndTool = NULL;
		}
	}
	if( ( nEvent & EVENT_CLOSE_FRAME ) && m_nToolbarID != 0 ){
		Editor_ToolbarClose( m_hWnd, m_nToolbarID );   // 正在卸载插件；这会发送 EVENT_TOOLBAR_CLOSED
	}
}
```

工具栏的窗口可以包含任何控件，例如文本框或列表。与[自定义分栏](custom_bar)不同，工具栏关闭时，EmEditor 不会销毁该窗口，必须由插件来销毁。

## 另请参阅

- [Editor\_ToolbarOpen](../macro/editor_toolbaropen)
- [TOOLBAR\_INFO](../structure/toolbar_info)
- [名称、图标和菜单文本 (教程)](appearance)
- [一个插件中的多个命令 (教程)](several_commands)
