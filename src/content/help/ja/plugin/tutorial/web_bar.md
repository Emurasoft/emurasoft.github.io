# カスタム バーに Web ページを表示する (チュートリアル)

WebView2 を使用すると、プラグインのカスタム バーに Web ページを表示できます。次の例は、HTML のプレビューです。アクティブな文書を表示し、内容が変更されると表示を更新します。先に[カスタム バーを作成する (チュートリアル)](custom_bar)をお読みください。 {{win}}

## プロジェクトを準備する

1. Visual Studio で、**プロジェクト** メニューの **NuGet パッケージの管理** を選択し、`Microsoft.Web.WebView2` パッケージをインストールします。
2. Visual Studio を閉じ、プロジェクト ファイル `MyPlugin.vcxproj` を EmEditor で開いて、`Microsoft.Web.WebView2.targets` をインポートする行の上に次の行を追加します。これにより、プラグインに別の DLL ファイルを付ける必要がなくなります。

```xml
<PropertyGroup>
  <WebView2LoaderPreference>Static</WebView2LoaderPreference>
</PropertyGroup>
```

ユーザーのコンピューターには、WebView2 ランタイムが必要です。Windows 11 には含まれています。

## クラス

`MyPlugin.h` で、`_USE_CUSTOM_BAR` を TRUE に変更し、クラスの前に次の行を追加します。

```cpp
#include <wrl.h>
#include <WebView2.h>
using namespace Microsoft::WRL;
```

クラスに次の行を追加します。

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

## コード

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

// バーを作成し、その中でブラウザーの作成を開始する。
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

	WCHAR szFolder[MAX_PATH];   // ブラウザーのファイルの保存先
	ExpandEnvironmentStringsW( L"%LOCALAPPDATA%\\MyPlugin\\WebView2", szFolder, _countof( szFolder ) );
	const HWND hwndBar = m_hwndBar;
	const HWND hwndFrame = m_hWnd;
	CreateCoreWebView2EnvironmentWithOptions( nullptr, szFolder, nullptr,
		Callback<ICoreWebView2CreateCoreWebView2EnvironmentCompletedHandler>( [hwndBar, hwndFrame]( HRESULT hr, ICoreWebView2Environment* pEnv ) -> HRESULT {
			if( FAILED( hr ) || !IsWindow( hwndBar ) )  return S_OK;   // 待っている間にユーザーがバーを閉じた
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
		pSettings->put_IsScriptEnabled( FALSE );   // 文書のスクリプトを実行しない
	}
	ResizeWeb();
	UpdateWeb();
}

// アクティブな文書の文字列を表示する。
void CMyFrame::UpdateWeb()
{
	m_bUpdate = false;
	if( m_pWebView == nullptr )  return;
	const UINT_PTR n = Editor_GetTextW( m_hWnd, 0, NULL );
	if( n > 1000000 ){   // NavigateToString の上限は 2 MB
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
		if( m_nBarID != 0 )  Editor_CustomBarClose( m_hWnd, m_nBarID );   // プラグインがアンロードされる
		UnregisterClass( L"MyPluginWebBar", EEGetInstanceHandle() );
	}
	if( m_nBarID == 0 )  return;
	if( nEvent & ( EVENT_CHANGE | EVENT_DOC_SEL_CHANGED | EVENT_FILE_OPENED ) )  m_bUpdate = true;
	if( ( nEvent & EVENT_IDLE ) && m_bUpdate )  UpdateWeb();
}
```

## コードの動作

- WebView2 は、バックグラウンドで起動します。`OnWebReady` は、その後、ブラウザーの準備ができた時に呼び出されます。それより前にユーザーがバーを閉じると、ウィンドウは既に存在しません。コードでは、これを `IsWindow` で確認しています。
- ブラウザーには、ファイルを保存するフォルダーが必要です。`CreateCoreWebView2EnvironmentWithOptions` の 2 番目のパラメーターを指定しないと、`EmEditor.exe` のフォルダーを使用しようとしますが、通常のユーザーはこのフォルダーに書き込めません。
- `EVENT_IDLE` を使用しているため、ページは 1 文字ごとではなく、ユーザーが入力を止めた時に更新されます。
- `put_IsScriptEnabled( FALSE )` は、文書に含まれるスクリプトが実行されないようにします。自分で作成したページを表示する場合は、この行を削除してもかまいません。

## インターネットのページやファイルを表示する

`NavigateToString` の代わりに `Navigate` を使用します。

```cpp
m_pWebView->Navigate( L"https://help.emeditor.com/" );
```

EmEditor には、文書のプレビューを表示するプラグインも付属しています。[\[Web プレビュー\] プラグインの使い方](../../howto/plugin/plugin_webpreview)を参照してください。

## 関連項目

- [カスタム バーを作成する (チュートリアル)](custom_bar)
- [ダーク モードと高解像度に対応する (チュートリアル)](dark_mode)
- [イベントに応答する (チュートリアル)](events)
- [Web サービスを使用する (チュートリアル)](web_service)
