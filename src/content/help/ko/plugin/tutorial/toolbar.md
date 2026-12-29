# 사용자 지정 도구 모음 (튜토리얼)

플러그 인마다 플러그 인 도구 모음에 버튼이 하나 있습니다. 버튼 하나로 부족하면 플러그 인이 자체 도구 모음을 열 수도 있습니다. 다음 예시는 선택한 텍스트를 대문자 또는 소문자로 변경하는 버튼 두 개가 있는 도구 모음을 표시합니다. {{win}}

## 클래스

`MyPlugin.h`의 클래스에 다음 줄을 추가합니다.

```cpp
HWND m_hwndTool = NULL;
UINT m_nToolbarID = 0;
void OpenToolbar();
void OnButton( int nID );
```

`MyPlugin.h`의 위쪽에 `#include <commctrl.h>`를 추가하고, 다른 `#pragma` 줄 아래에 `#pragma comment( lib, "comctl32.lib" )`를 추가합니다.

## 코드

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
			DestroyWindow( m_hwndTool );   // EmEditor는 창을 소멸시키지 않음
			m_hwndTool = NULL;
		}
	}
	if( ( nEvent & EVENT_CLOSE_FRAME ) && m_nToolbarID != 0 ){
		Editor_ToolbarClose( m_hWnd, m_nToolbarID );   // 플러그 인이 언로드되는 중입니다. EVENT_TOOLBAR_CLOSED가 전송됩니다
	}
}
```

도구 모음의 창에는 텍스트 상자나 목록과 같은 어떤 컨트롤이든 넣을 수 있습니다. [사용자 지정 모음](custom_bar)과 달리 도구 모음을 닫아도 EmEditor는 창을 소멸시키지 않습니다. 플러그 인이 직접 소멸시켜야 합니다.

## 참조

- [Editor\_ToolbarOpen](../macro/editor_toolbaropen)
- [TOOLBAR\_INFO](../structure/toolbar_info)
- [이름, 아이콘 및 메뉴 텍스트 (튜토리얼)](appearance)
- [플러그 인 하나에 여러 명령 넣기 (튜토리얼)](several_commands)
