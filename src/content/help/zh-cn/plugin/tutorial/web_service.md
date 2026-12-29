# 使用 Web 服务 (教程)

插件可以将文本发送到互联网上或公司内部的服务，例如进行翻译或检查，然后插入返回的结果。本页使用 WinHTTP，它是 Windows 的一部分。 {{win}}

## 用于测试的服务

无需互联网也可以测试该插件。如果你有 Python，请将以下脚本保存为 `service.py`，并用 `python service.py` 运行。它会将收到的文本转换为大写后返回。

```python
from http.server import BaseHTTPRequestHandler, HTTPServer

class Service( BaseHTTPRequestHandler ):
    def do_POST( self ):
        text = self.rfile.read( int( self.headers["Content-Length"] ) ).decode( "utf-8" )
        answer = text.upper().encode( "utf-8" )
        self.send_response( 200 )
        self.send_header( "Content-Type", "text/plain; charset=utf-8" )
        self.send_header( "Content-Length", str( len( answer ) ) )
        self.end_headers()
        self.wfile.write( answer )

HTTPServer( ( "localhost", 8000 ), Service ).serve_forever()
```

## 类

在 `MyPlugin.h` 的顶部添加 `#include <memory>`、`#include <thread>` 和 `struct CAnswer;`。将以下行添加到类中：

```cpp
HWND m_hwndNotify = NULL;
std::thread m_thread;
void OnAnswer( const CAnswer& a );
```

## 代码

该插件将所选文本发送到服务，并用返回的结果替换所选文本。

```cpp
#include <winhttp.h>
#pragma comment( lib, "winhttp.lib" )

constexpr UINT WM_FINISHED = WM_APP + 1;

struct CRequest {
	std::wstring strHost;
	INTERNET_PORT nPort = INTERNET_DEFAULT_HTTPS_PORT;
	bool bSecure = true;
	std::wstring strPath;
	std::wstring strHeaders;   // 每一行以 \r\n 结尾
	std::string strBody;   // UTF-8
};

struct CAnswer {
	DWORD nStatus = 0;   // 200 表示成功，0 表示没有收到响应
	std::string strBody;   // UTF-8
	HEEDOC hDoc = NULL;
};

static std::string ToUtf8( const std::wstring& str )
{
	std::string strOut( WideCharToMultiByte( CP_UTF8, 0, str.c_str(), (int)str.length(), NULL, 0, NULL, NULL ), 0 );
	WideCharToMultiByte( CP_UTF8, 0, str.c_str(), (int)str.length(), strOut.data(), (int)strOut.length(), NULL, NULL );
	return strOut;
}

static std::wstring FromUtf8( const std::string& str )
{
	std::wstring strOut( MultiByteToWideChar( CP_UTF8, 0, str.c_str(), (int)str.length(), NULL, 0 ), 0 );
	MultiByteToWideChar( CP_UTF8, 0, str.c_str(), (int)str.length(), strOut.data(), (int)strOut.length() );
	return strOut;
}

// 发送请求，并等待响应。请只在你自己的线程中调用此函数。
static CAnswer SendRequest( const CRequest& r )
{
	CAnswer a;
	HINTERNET hSession = WinHttpOpen( L"MyPlugin/1.0", WINHTTP_ACCESS_TYPE_AUTOMATIC_PROXY, WINHTTP_NO_PROXY_NAME, WINHTTP_NO_PROXY_BYPASS, 0 );
	if( hSession == NULL )  return a;
	WinHttpSetTimeouts( hSession, 5000, 5000, 10000, 10000 );   // 毫秒：名称解析、连接、发送、接收
	HINTERNET hConnect = WinHttpConnect( hSession, r.strHost.c_str(), r.nPort, 0 );
	HINTERNET hRequest = hConnect ? WinHttpOpenRequest( hConnect, L"POST", r.strPath.c_str(), NULL, WINHTTP_NO_REFERER, WINHTTP_DEFAULT_ACCEPT_TYPES, r.bSecure ? WINHTTP_FLAG_SECURE : 0 ) : NULL;
	if( hRequest != NULL && WinHttpSendRequest( hRequest, r.strHeaders.c_str(), (DWORD)-1, (LPVOID)r.strBody.data(), (DWORD)r.strBody.size(), (DWORD)r.strBody.size(), 0 ) && WinHttpReceiveResponse( hRequest, NULL ) ){
		DWORD nStatus = 0, cb = sizeof( nStatus );
		WinHttpQueryHeaders( hRequest, WINHTTP_QUERY_STATUS_CODE | WINHTTP_QUERY_FLAG_NUMBER, WINHTTP_HEADER_NAME_BY_INDEX, &nStatus, &cb, WINHTTP_NO_HEADER_INDEX );
		char buf[8192];
		DWORD dwRead = 0;
		BOOL bRead;
		while( ( bRead = WinHttpReadData( hRequest, buf, sizeof( buf ), &dwRead ) ) != FALSE && dwRead != 0 )  a.strBody.append( buf, dwRead );
		if( bRead )  a.nStatus = nStatus;   // 已收到完整的响应
	}
	if( hRequest != NULL )  WinHttpCloseHandle( hRequest );
	if( hConnect != NULL )  WinHttpCloseHandle( hConnect );
	WinHttpCloseHandle( hSession );
	return a;
}

// 此函数重新在 EmEditor 的线程中运行。
void CMyFrame::OnAnswer( const CAnswer& a )
{
	if( m_thread.joinable() )  m_thread.join();
	if( a.nStatus != 200 ){
		WCHAR sz[80];
		swprintf_s( sz, L"The service did not answer correctly (%u).", a.nStatus );
		Editor_SetStatusW( m_hWnd, sz, STATUS_FLAG_WARNING );
		return;
	}
	if( (HEEDOC)Editor_Info( m_hWnd, EI_GET_ACTIVE_DOC, 0 ) != a.hDoc ){
		Editor_SetStatusW( m_hWnd, L"The answer was not inserted, because another document is active.", STATUS_FLAG_WARNING );
		return;
	}
	Editor_InsertW( m_hWnd, FromUtf8( a.strBody ).c_str(), true );
	Editor_SetStatusW( m_hWnd, L"" );
}

static LRESULT CALLBACK NotifyProc( HWND hwnd, UINT msg, WPARAM wParam, LPARAM lParam )
{
	if( msg == WM_FINISHED ){
		std::unique_ptr<CAnswer> p( (CAnswer*)lParam );
		CMyFrame* pFrame = (CMyFrame*)GetWindowLongPtr( hwnd, GWLP_USERDATA );
		pFrame->OnAnswer( *p );
		return 0;
	}
	return DefWindowProc( hwnd, msg, wParam, lParam );
}

void CMyFrame::OnCommand( HWND hwndView )
{
	if( m_thread.joinable() )  return;   // 仍在等待响应
	const UINT_PTR nSize = Editor_GetSelTextW( hwndView, 0, NULL );
	if( nSize <= 1 )  return;   // 没有选择任何内容
	std::vector<WCHAR> buf( nSize );
	Editor_GetSelTextW( hwndView, nSize, buf.data() );

	if( m_hwndNotify == NULL ){
		WNDCLASS wc = { 0 };
		wc.lpfnWndProc = NotifyProc;
		wc.hInstance = EEGetInstanceHandle();
		wc.lpszClassName = L"MyPluginNotify";
		RegisterClass( &wc );
		m_hwndNotify = CreateWindow( wc.lpszClassName, NULL, 0, 0, 0, 0, 0, HWND_MESSAGE, NULL, wc.hInstance, NULL );
		if( m_hwndNotify == NULL )  return;
		SetWindowLongPtr( m_hwndNotify, GWLP_USERDATA, (LONG_PTR)this );
	}

	CRequest r;
	r.strHost = L"localhost";
	r.nPort = 8000;
	r.bSecure = false;   // 仅用于此电脑上的服务
	r.strPath = L"/upper";
	r.strHeaders = L"Content-Type: text/plain; charset=utf-8\r\n";
	r.strBody = ToUtf8( buf.data() );

	Editor_SetStatusW( hwndView, L"Waiting for the service..." );
	const HWND hwndNotify = m_hwndNotify;
	const HEEDOC hDoc = (HEEDOC)Editor_Info( hwndView, EI_GET_ACTIVE_DOC, 0 );
	m_thread = std::thread( [hwndNotify, hDoc, r]() {
		CAnswer* p = new CAnswer( SendRequest( r ) );
		p->hDoc = hDoc;
		if( !PostMessage( hwndNotify, WM_FINISHED, 0, (LPARAM)p ) )  delete p;
	} );
}

void CMyFrame::OnEvents( HWND hwndView, UINT nEvent, LPARAM lParam )
{
	if( ( nEvent & EVENT_CLOSE_FRAME ) && m_hwndNotify != NULL ){
		if( m_thread.joinable() )  m_thread.join();   // 线程必须在卸载 DLL 之前结束
		MSG msg;
		while( PeekMessage( &msg, m_hwndNotify, WM_FINISHED, WM_FINISHED, PM_REMOVE ) )  delete (CAnswer*)msg.lParam;   // 来得太晚的响应
		DestroyWindow( m_hwndNotify );
		m_hwndNotify = NULL;
		UnregisterClass( L"MyPluginNotify", EEGetInstanceHandle() );
	}
}
```

## 工作原理

1. `OnCommand` 读取所选文本，并启动线程。插件等待期间，用户可以继续工作。
2. 线程发送请求。它不调用 EmEditor 的任何函数。收到完整的响应后，它会向插件的一个隐藏窗口发送消息。
3. `OnAnswer` 重新在 EmEditor 的线程中运行，因此可以插入文本。结果会替换此时所选的文本。如果用户选择了其他标签页，插件不会插入结果。
4. EmEditor 的窗口关闭时，插件会等待线程结束。如果服务没有响应，用户必须等到 `WinHttpSetTimeouts` 中的时间限制结束，因此请设置较短的时间限制。

## 使用实际的服务

- 将 `strHost` 设置为服务器的名称，例如 `L"api.example.com"`，并删除 `OnCommand` 中设置 `nPort` 和 `bSecure` 的两行。这样，插件会使用 HTTPS，文本会加密传输。
- 许多服务需要在标头中提供密钥，例如 `Authorization: Bearer` 加上密钥。请将其作为另一行添加到 `strHeaders`。不要将密钥写入源代码。请让用户在[对话框](dialog)中输入。
- 许多服务接收和返回 JSON。请使用 JSON 库来创建和读取 JSON。如果你自己将文本放入 JSON 字符串，引号、反斜杠和换行符会导致错误。
- 文本会离开用户的电脑。请告诉用户文本会发送到哪个服务，并且只发送必要的文本。

如果使用宏就足够了，请参阅[从网络获取数据 (教程)](../../macro/tutorial/tutorial_fetch)。EmEditor 本身也有 [AI 功能](../../howto/ai/index)。

## 另请参阅

- [在后台执行耗时的工作 (教程)](thread)
- [自定义分栏中的网页 (教程)](web_bar)
- [运行其他程序 (教程)](external_program)
- [编码和换行符 (教程)](encoding)
