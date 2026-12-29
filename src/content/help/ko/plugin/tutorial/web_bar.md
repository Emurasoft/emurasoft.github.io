# 사용자 지정 모음에 웹 페이지 표시 (튜토리얼)

WebView2를 사용하면 플러그 인이 사용자 지정 모음에 웹 페이지를 표시할 수 있습니다. 다음 예시는 HTML 미리 보기입니다. 활성 문서를 표시하고, 텍스트를 변경하면 업데이트합니다. 먼저 [사용자 지정 모음 (튜토리얼)](custom_bar)을 읽으십시오. {{win}}

## 프로젝트를 준비하려면

1. Visual Studio의 **프로젝트** 메뉴에서 **NuGet 패키지 관리**를 선택하고 `Microsoft.Web.WebView2` 패키지를 설치합니다.
2. Visual Studio를 닫고 프로젝트 파일 `MyPlugin.vcxproj`를 EmEditor에서 연 다음, `Microsoft.Web.WebView2.targets`를 가져오는 줄 위에 다음 줄을 추가합니다. 그러면 플러그 인에 다른 DLL 파일이 필요하지 않습니다.

```xml
<PropertyGroup>
  <WebView2LoaderPreference>Static</WebView2LoaderPreference>
</PropertyGroup>
```

사용자의 컴퓨터에는 WebView2 런타임이 필요합니다. Windows 11에는 이미 포함되어 있습니다.

## 클래스

`MyPlugin.h`에서 `_USE_CUSTOM_BAR`를 TRUE로 변경하고, 클래스 앞에 다음 줄을 추가합니다.

```cpp
#include <wrl.h>
#include <WebView2.h>
using namespace Microsoft::WRL;
```

클래스에 다음 줄을 추가합니다.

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

## 코드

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

// 바를 만들고, 그 안에 브라우저를 만들기 시작합니다.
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

	WCHAR szFolder[MAX_PATH];   // 브라우저가 파일을 저장하는 곳
	ExpandEnvironmentStringsW( L"%LOCALAPPDATA%\\MyPlugin\\WebView2", szFolder, _countof( szFolder ) );
	const HWND hwndBar = m_hwndBar;
	const HWND hwndFrame = m_hWnd;
	CreateCoreWebView2EnvironmentWithOptions( nullptr, szFolder, nullptr,
		Callback<ICoreWebView2CreateCoreWebView2EnvironmentCompletedHandler>( [hwndBar, hwndFrame]( HRESULT hr, ICoreWebView2Environment* pEnv ) -> HRESULT {
			if( FAILED( hr ) || !IsWindow( hwndBar ) )  return S_OK;   // 그사이에 사용자가 바를 닫았음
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
		pSettings->put_IsScriptEnabled( FALSE );   // 문서의 스크립트를 실행하지 않음
	}
	ResizeWeb();
	UpdateWeb();
}

// 활성 문서의 텍스트를 표시합니다.
void CMyFrame::UpdateWeb()
{
	m_bUpdate = false;
	if( m_pWebView == nullptr )  return;
	const UINT_PTR n = Editor_GetTextW( m_hWnd, 0, NULL );
	if( n > 1000000 ){   // NavigateToString의 제한은 2MB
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
		if( m_nBarID != 0 )  Editor_CustomBarClose( m_hWnd, m_nBarID );   // 플러그 인이 언로드되는 중입니다
		UnregisterClass( L"MyPluginWebBar", EEGetInstanceHandle() );
	}
	if( m_nBarID == 0 )  return;
	if( nEvent & ( EVENT_CHANGE | EVENT_DOC_SEL_CHANGED | EVENT_FILE_OPENED ) )  m_bUpdate = true;
	if( ( nEvent & EVENT_IDLE ) && m_bUpdate )  UpdateWeb();
}
```

## 작동 방식

- WebView2는 백그라운드에서 시작됩니다. `OnWebReady`는 나중에 브라우저가 준비되면 호출됩니다. 그 전에 사용자가 모음을 닫으면 창이 더 이상 존재하지 않습니다. 코드에서는 이를 `IsWindow`로 확인합니다.
- 브라우저에는 파일을 저장할 폴더가 필요합니다. `CreateCoreWebView2EnvironmentWithOptions`의 두 번째 매개 변수를 지정하지 않으면 브라우저는 `EmEditor.exe`의 폴더를 사용하려고 하지만, 일반 사용자는 그 폴더에 쓸 수 없습니다.
- `EVENT_IDLE`을 사용하므로 페이지는 문자를 입력할 때마다 업데이트되지 않고, 사용자가 입력을 멈추면 업데이트됩니다.
- `put_IsScriptEnabled( FALSE )`는 문서에 있는 스크립트가 실행되지 않게 합니다. 직접 만든 페이지를 표시하는 경우에는 이 줄을 제거해도 됩니다.

## 인터넷의 페이지나 파일을 표시하려면

`NavigateToString` 대신 `Navigate`를 사용하십시오.

```cpp
m_pWebView->Navigate( L"https://help.emeditor.com/" );
```

EmEditor에는 문서의 미리 보기를 표시하는 플러그 인도 있습니다. [웹 미리 보기 플러그 인을 사용하려면](../../howto/plugin/plugin_webpreview)을 참조하십시오.

## 참조

- [사용자 지정 모음 (튜토리얼)](custom_bar)
- [어두운 모드와 고해상도 (튜토리얼)](dark_mode)
- [이벤트 처리 (튜토리얼)](events)
- [웹 서비스 사용 (튜토리얼)](web_service)
