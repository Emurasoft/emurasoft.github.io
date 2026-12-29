# カスタム ツール バーを作成する (チュートリアル)

プラグインのボタンは、プラグイン ツール バーに表示されます。1 つのボタンでは足りない場合、独自のツール バーを開くこともできます。次の例では、選択した文字列を大文字または小文字に変換する 2 つのボタンがあるツール バーを表示します。 {{win}}

## クラス

`MyPlugin.h` のクラスに次の行を追加します。

```cpp
HWND m_hwndTool = NULL;
UINT m_nToolbarID = 0;
void OpenToolbar();
void OnButton( int nID );
```

`MyPlugin.h` の先頭に `#include <commctrl.h>` を追加し、もう 1 つの `#pragma` 行の下に `#pragma comment( lib, "comctl32.lib" )` を追加します。

## コード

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
			DestroyWindow( m_hwndTool );   // EmEditor はウィンドウを破棄しない
			m_hwndTool = NULL;
		}
	}
	if( ( nEvent & EVENT_CLOSE_FRAME ) && m_nToolbarID != 0 ){
		Editor_ToolbarClose( m_hWnd, m_nToolbarID );   // プラグインがアンロードされる。これにより EVENT_TOOLBAR_CLOSED が送られる
	}
}
```

ツール バーのウィンドウには、テキスト ボックスや一覧など、任意のコントロールを配置できます。[カスタム バー](custom_bar)とは異なり、ツール バーが閉じられても、EmEditor はウィンドウを破棄しません。プラグインで破棄する必要があります。

## 関連項目

- [Editor\_ToolbarOpen](../macro/editor_toolbaropen)
- [TOOLBAR\_INFO](../structure/toolbar_info)
- [名前、アイコン、メニューの文字列を設定する (チュートリアル)](appearance)
- [1 つのプラグインに複数のコマンドを用意する (チュートリアル)](several_commands)
