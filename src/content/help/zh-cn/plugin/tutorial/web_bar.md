# 自定义分栏中的网页 (教程)

借助 WebView2，插件可以在自定义分栏中显示网页。下面的示例是 HTML 预览：它显示活动文档，并在你更改文本时进行更新。请先阅读[自定义分栏 (教程)](custom_bar)。 {{win}}

## 准备项目

1. 在 Visual Studio 的 **项目** 菜单上选择 **管理 NuGet 程序包**，然后安装程序包 `Microsoft.Web.WebView2`。
2. 关闭 Visual Studio，在 EmEditor 中打开项目文件 `MyPlugin.vcxproj`，然后在导入 `Microsoft.Web.WebView2.targets` 的行的上方添加以下行。这样，你的插件就不需要其他 DLL 文件。

```xml
<PropertyGroup>
  <WebView2LoaderPreference>Static</WebView2LoaderPreference>
</PropertyGroup>
```

用户的电脑需要安装 WebView2 运行时。Windows 11 已包含该运行时。

## 类

在 `MyPlugin.h` 中，将 `_USE_CUSTOM_BAR` 更改为 TRUE，并在类之前添加以下行：

```cpp
#include <wrl.h>
#include <WebView2.h>
using namespace Microsoft::WRL;
```

将以下行添加到类中：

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

## 代码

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

// 创建分栏，并开始在其中创建浏览器。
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

	WCHAR szFolder[MAX_PATH];   // 浏览器将其文件保存在此处
	ExpandEnvironmentStringsW( L"%LOCALAPPDATA%\\MyPlugin\\WebView2", szFolder, _countof( szFolder ) );
	const HWND hwndBar = m_hwndBar;
	const HWND hwndFrame = m_hWnd;
	CreateCoreWebView2EnvironmentWithOptions( nullptr, szFolder, nullptr,
		Callback<ICoreWebView2CreateCoreWebView2EnvironmentCompletedHandler>( [hwndBar, hwndFrame]( HRESULT hr, ICoreWebView2Environment* pEnv ) -> HRESULT {
			if( FAILED( hr ) || !IsWindow( hwndBar ) )  return S_OK;   // 在此期间用户关闭了分栏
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
		pSettings->put_IsScriptEnabled( FALSE );   // 不运行文档中的脚本
	}
	ResizeWeb();
	UpdateWeb();
}

// 显示活动文档的文本。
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
		if( m_nBarID != 0 )  Editor_CustomBarClose( m_hWnd, m_nBarID );   // 正在卸载插件
		UnregisterClass( L"MyPluginWebBar", EEGetInstanceHandle() );
	}
	if( m_nBarID == 0 )  return;
	if( nEvent & ( EVENT_CHANGE | EVENT_DOC_SEL_CHANGED | EVENT_FILE_OPENED ) )  m_bUpdate = true;
	if( ( nEvent & EVENT_IDLE ) && m_bUpdate )  UpdateWeb();
}
```

## 工作原理

- WebView2 在后台启动。浏览器准备就绪之后，才会调用 `OnWebReady`。如果用户在此之前关闭了分栏，窗口就不再存在。代码用 `IsWindow` 检查这种情况。
- 浏览器需要一个用于保存其文件的文件夹。如果不指定 `CreateCoreWebView2EnvironmentWithOptions` 的第二个参数，浏览器会尝试使用 `EmEditor.exe` 所在的文件夹，而普通用户无法写入该文件夹。
- 使用 `EVENT_IDLE` 时，页面会在用户停止键入后更新，而不是在每次键入字符后更新。
- `put_IsScriptEnabled( FALSE )` 会阻止文档中的脚本运行。如果显示的是你自己的页面，可以删除这一行。

## 显示互联网上的页面或文件

请使用 `Navigate` 代替 `NavigateToString`：

```cpp
m_pWebView->Navigate( L"https://help.emeditor.com/" );
```

EmEditor 也自带一个显示文档预览的插件。请参阅[使用网页预览插件](../../howto/plugin/plugin_webpreview)。

## 另请参阅

- [自定义分栏 (教程)](custom_bar)
- [深色模式和高分辨率 (教程)](dark_mode)
- [响应事件 (教程)](events)
- [使用 Web 服务 (教程)](web_service)
