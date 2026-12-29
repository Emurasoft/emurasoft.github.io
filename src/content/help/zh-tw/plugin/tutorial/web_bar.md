# 自訂列中的網頁 (教學)

使用 WebView2，外掛程式可以在自訂列中顯示網頁。此範例是 HTML 的預覽：它會顯示使用中的文件，並在您變更文字時更新。請先閱讀[自訂列 (教學)](custom_bar)。 {{win}}

## 準備專案

1. 在 Visual Studio 的 **專案** 功能表中，選擇 **管理 NuGet 套件**，然後安裝 `Microsoft.Web.WebView2` 套件。
2. 關閉 Visual Studio，在 EmEditor 中開啟專案檔 `MyPlugin.vcxproj`，並在匯入 `Microsoft.Web.WebView2.targets` 的那一行上方加入下列幾行。這樣一來，您的外掛程式就不需要其他 DLL 檔案。

```xml
<PropertyGroup>
  <WebView2LoaderPreference>Static</WebView2LoaderPreference>
</PropertyGroup>
```

使用者的電腦需要 WebView2 Runtime。Windows 11 已包含此元件。

## 類別

在 `MyPlugin.h` 中，將 `_USE_CUSTOM_BAR` 變更為 TRUE，並在類別之前加入下列幾行：

```cpp
#include <wrl.h>
#include <WebView2.h>
using namespace Microsoft::WRL;
```

請將下列幾行加入類別：

```cpp
HWND m_hwndBar = NULL;
UINT m_nBarID = 0;
bool m_bUpdate = false;
ComPtr<ICoreWebView2Controller> m_pController;
ComPtr<ICoreWebView2> m_pWebView;
void OpenBar();
void ResizeWeb();
void OnWebReady( ICoreWebView2Controller* pController );
void UpdateWeb();
```

## 程式碼

```cpp
static const WCHAR s_szClass[] = L"MyPluginWebBar";

static LRESULT CALLBACK BarProc( HWND hwnd, UINT msg, WPARAM wParam, LPARAM lParam )
{
	CMyFrame* pFrame = (CMyFrame*)GetWindowLongPtr( hwnd, GWLP_USERDATA );
	if( msg == WM_SIZE && pFrame != NULL )  pFrame->ResizeWeb();
	return DefWindowProc( hwnd, msg, wParam, lParam );
}

void CMyFrame::ResizeWeb()
{
	if( m_pController == nullptr )  return;
	RECT rc;
	GetClientRect( m_hwndBar, &rc );
	m_pController->put_Bounds( rc );
}

// 建立自訂列，並開始在其中建立瀏覽器。
void CMyFrame::OpenBar()
{
	WNDCLASS wc = { 0 };
	wc.lpfnWndProc = BarProc;
	wc.hInstance = EEGetInstanceHandle();
	wc.hCursor = LoadCursor( NULL, IDC_ARROW );
	wc.lpszClassName = s_szClass;
	RegisterClass( &wc );
	m_hwndBar = CreateWindowEx( WS_EX_CONTROLPARENT, s_szClass, NULL, WS_CHILD | WS_VISIBLE | WS_CLIPCHILDREN, 0, 0, 300, 300, m_hWnd, NULL, wc.hInstance, NULL );
	if( m_hwndBar == NULL )  return;
	SetWindowLongPtr( m_hwndBar, GWLP_USERDATA, (LONG_PTR)this );

	CUSTOM_BAR_INFO cbi = { 0 };
	cbi.cbSize = sizeof( cbi );
	cbi.hwndClient = m_hwndBar;
	cbi.pszTitle = L"HTML Preview";
	cbi.iPos = CUSTOM_BAR_RIGHT;
	m_nBarID = Editor_CustomBarOpen( m_hWnd, &cbi );
	if( m_nBarID == 0 ){
		DestroyWindow( m_hwndBar );
		m_hwndBar = NULL;
		return;
	}

	WCHAR szFolder[MAX_PATH];   // 瀏覽器會將其檔案儲存在此處
	ExpandEnvironmentStringsW( L"%LOCALAPPDATA%\\MyPlugin\\WebView2", szFolder, _countof( szFolder ) );
	const HWND hwndBar = m_hwndBar;
	const HWND hwndFrame = m_hWnd;
	CreateCoreWebView2EnvironmentWithOptions( nullptr, szFolder, nullptr,
		Callback<ICoreWebView2CreateCoreWebView2EnvironmentCompletedHandler>( [hwndBar, hwndFrame]( HRESULT hr, ICoreWebView2Environment* pEnv ) -> HRESULT {
			if( FAILED( hr ) || !IsWindow( hwndBar ) )  return S_OK;   // 使用者在此期間關閉了自訂列
			return pEnv->CreateCoreWebView2Controller( hwndBar,
				Callback<ICoreWebView2CreateCoreWebView2ControllerCompletedHandler>( [hwndBar, hwndFrame]( HRESULT hr, ICoreWebView2Controller* pController ) -> HRESULT {
					if( FAILED( hr ) || !IsWindow( hwndBar ) )  return S_OK;
					CMyFrame* pFrame = static_cast<CMyFrame*>( GetFrame( hwndFrame ) );
					if( pFrame != NULL )  pFrame->OnWebReady( pController );
					return S_OK;
				} ).Get() );
		} ).Get() );
}

void CMyFrame::OnWebReady( ICoreWebView2Controller* pController )
{
	m_pController = pController;
	m_pController->get_CoreWebView2( &m_pWebView );
	ComPtr<ICoreWebView2Settings> pSettings;
	if( SUCCEEDED( m_pWebView->get_Settings( &pSettings ) ) ){
		pSettings->put_IsScriptEnabled( FALSE );   // 不執行文件中的指令碼
	}
	ResizeWeb();
	UpdateWeb();
}

// 顯示使用中文件的文字。
void CMyFrame::UpdateWeb()
{
	m_bUpdate = false;
	if( m_pWebView == nullptr )  return;
	const UINT_PTR n = Editor_GetTextW( m_hWnd, 0, NULL );
	if( n > 1000000 ){   // NavigateToString 的上限是 2 MB
		m_pWebView->NavigateToString( L"The document is too large." );
		return;
	}
	std::vector<WCHAR> buf( n + 1 );
	Editor_GetTextW( m_hWnd, n + 1, buf.data() );
	m_pWebView->NavigateToString( buf.data() );
}

void CMyFrame::OnCommand( HWND hwndView )
{
	if( m_nBarID == 0 )  OpenBar();
	else  Editor_CustomBarClose( m_hWnd, m_nBarID );
}

BOOL CMyFrame::QueryStatus( HWND hwndView, LPBOOL pbChecked )
{
	*pbChecked = ( m_nBarID != 0 );
	return TRUE;
}

void CMyFrame::OnEvents( HWND hwndView, UINT nEvent, LPARAM lParam )
{
	if( nEvent & EVENT_CUSTOM_BAR_CLOSED ){
		const CUSTOM_BAR_CLOSE_INFO* pInfo = (const CUSTOM_BAR_CLOSE_INFO*)lParam;
		if( pInfo->nID == m_nBarID ){
			if( m_pController != nullptr )  m_pController->Close();
			m_pWebView = nullptr;
			m_pController = nullptr;
			m_hwndBar = NULL;
			m_nBarID = 0;
		}
	}
	if( nEvent & EVENT_CLOSE_FRAME ){
		if( m_nBarID != 0 )  Editor_CustomBarClose( m_hWnd, m_nBarID );   // 正在卸載外掛程式
		UnregisterClass( L"MyPluginWebBar", EEGetInstanceHandle() );
	}
	if( m_nBarID == 0 )  return;
	if( nEvent & ( EVENT_CHANGE | EVENT_DOC_SEL_CHANGED | EVENT_FILE_OPENED ) )  m_bUpdate = true;
	if( ( nEvent & EVENT_IDLE ) && m_bUpdate )  UpdateWeb();
}
```

## 運作方式

- WebView2 會在背景啟動。稍後瀏覽器準備就緒時，會呼叫 `OnWebReady`。如果使用者在此之前關閉了自訂列，視窗就不再存在。程式碼會使用 `IsWindow` 檢查這種情況。
- 瀏覽器需要用來存放其檔案的資料夾。如果沒有指定 `CreateCoreWebView2EnvironmentWithOptions` 的第二個參數，瀏覽器會嘗試使用 `EmEditor.exe` 的資料夾，但一般使用者無法寫入該資料夾。
- `EVENT_IDLE` 會在使用者停止輸入時更新網頁，而不是在每次輸入字元之後更新。
- `put_IsScriptEnabled( FALSE )` 會防止文件中的指令碼執行。如果要顯示您自己的網頁，可以移除這一行。

## 顯示網際網路上的網頁或檔案

請使用 `Navigate` 代替 `NavigateToString`：

```cpp
m_pWebView->Navigate( L"https://help.emeditor.com/" );
```

EmEditor 也有可以顯示文件預覽的外掛程式。請參閱[使用網頁預覽外掛程式](../../howto/plugin/plugin_webpreview)。

## 另請參閱

- [自訂列 (教學)](custom_bar)
- [深色模式和高解析度 (教學)](dark_mode)
- [回應事件 (教學)](events)
- [使用 Web 服務 (教學)](web_service)
