# Web Page in a Custom Bar (Tutorial)

With WebView2, a plug-in can show a web page in a custom bar. This example is a preview for HTML: it shows the active document, and updates it when you change the text. Read [Custom Bar (Tutorial)](custom_bar) first. {{win}}

## Prepare the Project

1. In Visual Studio, select **Manage NuGet Packages** on the **Project** menu, and install the package `Microsoft.Web.WebView2`.
2. Close Visual Studio, open the project file `MyPlugin.vcxproj` in EmEditor, and add these lines above the line that imports `Microsoft.Web.WebView2.targets`. Then your plug-in does not need another DLL file.

```xml
<PropertyGroup>
  <WebView2LoaderPreference>Static</WebView2LoaderPreference>
</PropertyGroup>
```

The computer of the user needs the WebView2 Runtime. Windows 11 includes it.

## Class

In `MyPlugin.h`, change `_USE_CUSTOM_BAR` to TRUE, and add these lines before the class:

```cpp
#include <wrl.h>
#include <WebView2.h>
using namespace Microsoft::WRL;
```

Add these lines to the class:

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

## Code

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

// Creates the bar, and starts to create the browser in it.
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

	WCHAR szFolder[MAX_PATH];   // the browser saves its files here
	ExpandEnvironmentStringsW( L"%LOCALAPPDATA%\\MyPlugin\\WebView2", szFolder, _countof( szFolder ) );
	const HWND hwndBar = m_hwndBar;
	const HWND hwndFrame = m_hWnd;
	CreateCoreWebView2EnvironmentWithOptions( nullptr, szFolder, nullptr,
		Callback<ICoreWebView2CreateCoreWebView2EnvironmentCompletedHandler>( [hwndBar, hwndFrame]( HRESULT hr, ICoreWebView2Environment* pEnv ) -> HRESULT {
			if( FAILED( hr ) || !IsWindow( hwndBar ) )  return S_OK;   // the user closed the bar in the meantime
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
		pSettings->put_IsScriptEnabled( FALSE );   // do not run the scripts of the document
	}
	ResizeWeb();
	UpdateWeb();
}

// Shows the text of the active document.
void CMyFrame::UpdateWeb()
{
	m_bUpdate = false;
	if( m_pWebView == nullptr )  return;
	const UINT_PTR n = Editor_GetTextW( m_hWnd, 0, NULL );
	if( n > 1000000 ){   // the limit of NavigateToString is 2 MB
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
		if( m_nBarID != 0 )  Editor_CustomBarClose( m_hWnd, m_nBarID );   // the plug-in is being unloaded
		UnregisterClass( L"MyPluginWebBar", EEGetInstanceHandle() );
	}
	if( m_nBarID == 0 )  return;
	if( nEvent & ( EVENT_CHANGE | EVENT_DOC_SEL_CHANGED | EVENT_FILE_OPENED ) )  m_bUpdate = true;
	if( ( nEvent & EVENT_IDLE ) && m_bUpdate )  UpdateWeb();
}
```

## How It Works

- WebView2 starts in the background. `OnWebReady` is called later, when the browser is ready. If the user closes the bar before that, the window does not exist any more. The code checks this with `IsWindow`.
- The browser needs a folder for its files. Without the second parameter of `CreateCoreWebView2EnvironmentWithOptions`, it tries to use the folder of `EmEditor.exe`, and a normal user cannot write there.
- `EVENT_IDLE` updates the page when the user stops typing, and not after each character.
- `put_IsScriptEnabled( FALSE )` prevents scripts in the document from running. If you show your own page, you can remove this line.

## Show a Page of the Internet or a File

Use `Navigate` instead of `NavigateToString`:

```cpp
m_pWebView->Navigate( L"https://help.emeditor.com/" );
```

EmEditor also has a plug-in that shows a preview of the document. See [To Use Web Preview Plug-in](../../howto/plugin/plugin_webpreview).

## See Also

- [Custom Bar (Tutorial)](custom_bar)
- [Dark Mode and High Resolutions (Tutorial)](dark_mode)
- [Responding to Events (Tutorial)](events)
- [Using a Web Service (Tutorial)](web_service)
