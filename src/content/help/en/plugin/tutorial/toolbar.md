# Custom Toolbar (Tutorial)

A plug-in has a button on the Plug-ins toolbar. If one button is not sufficient, it can also open a toolbar of its own. This example shows a toolbar with two buttons that change the selected text to uppercase or lowercase. {{win}}

## Class

Add these lines to the class in `MyPlugin.h`:

```cpp
HWND m_hwndTool = NULL;
UINT m_nToolbarID = 0;
void OpenToolbar();
void OnButton( int nID );
```

At the top of `MyPlugin.h`, add `#include <commctrl.h>`, and add `#pragma comment( lib, "comctl32.lib" )` below the other `#pragma` line.

## Code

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
			DestroyWindow( m_hwndTool );   // EmEditor does not destroy it
			m_hwndTool = NULL;
		}
	}
	if( ( nEvent & EVENT_CLOSE_FRAME ) && m_nToolbarID != 0 ){
		Editor_ToolbarClose( m_hWnd, m_nToolbarID );   // the plug-in is being unloaded; this sends EVENT_TOOLBAR_CLOSED
	}
}
```

The window of a toolbar can have any controls, for example a text box or a list. Unlike with a [custom bar](custom_bar), EmEditor does not destroy the window when the toolbar is closed. The plug-in must do it.

## See Also

- [Editor\_ToolbarOpen](../macro/editor_toolbaropen)
- [TOOLBAR\_INFO](../structure/toolbar_info)
- [Name, Icon, and Menu Text (Tutorial)](appearance)
- [Several Commands in One Plug-in (Tutorial)](several_commands)
