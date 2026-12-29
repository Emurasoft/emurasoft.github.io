# 使用 Web 服務 (教學)

外掛程式可以將文字傳送到網際網路上或公司內部的服務，例如翻譯或檢查文字的服務，然後插入服務的回應。本頁使用 Windows 內建的 WinHTTP。 {{win}}

## 測試用的服務

不需要網際網路也可以測試此外掛程式。如果您有 Python，請將此指令碼儲存為 `service.py`，然後使用 `python service.py` 執行。此服務會將收到的文字轉換為大寫後傳回。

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

## 類別

在 `MyPlugin.h` 的頂端加入 `#include <memory>`、`#include <thread>` 和 `struct CAnswer;`。請將下列幾行加入類別：

```cpp
HWND m_hwndNotify = NULL;
std::thread m_thread;
void OnAnswer( const CAnswer& a );
```

## 程式碼

此外掛程式會將選取的文字傳送到服務，並以回應取代選取的文字。

```cpp
#include <winhttp.h>
#pragma comment( lib, "winhttp.lib" )

constexpr UINT WM_FINISHED = WM_APP + 1;

struct CRequest {
	std::wstring strHost;
	INTERNET_PORT nPort = INTERNET_DEFAULT_HTTPS_PORT;
	bool bSecure = true;
	std::wstring strPath;
	std::wstring strHeaders;   // 每一行都以 \r\n 結尾
	std::string strBody;   // UTF-8
};

struct CAnswer {
	DWORD nStatus = 0;   // 200 表示成功，0 表示沒有回應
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

// 傳送要求並等待回應。請只在您自己的執行緒中呼叫此函式。
static CAnswer SendRequest( const CRequest& r )
{
	CAnswer a;
	HINTERNET hSession = WinHttpOpen( L"MyPlugin/1.0", WINHTTP_ACCESS_TYPE_AUTOMATIC_PROXY, WINHTTP_NO_PROXY_NAME, WINHTTP_NO_PROXY_BYPASS, 0 );
	if( hSession == NULL )  return a;
	WinHttpSetTimeouts( hSession, 5000, 5000, 10000, 10000 );   // 毫秒：名稱解析、連線、傳送、接收
	HINTERNET hConnect = WinHttpConnect( hSession, r.strHost.c_str(), r.nPort, 0 );
	HINTERNET hRequest = hConnect ? WinHttpOpenRequest( hConnect, L"POST", r.strPath.c_str(), NULL, WINHTTP_NO_REFERER, WINHTTP_DEFAULT_ACCEPT_TYPES, r.bSecure ? WINHTTP_FLAG_SECURE : 0 ) : NULL;
	if( hRequest != NULL && WinHttpSendRequest( hRequest, r.strHeaders.c_str(), (DWORD)-1, (LPVOID)r.strBody.data(), (DWORD)r.strBody.size(), (DWORD)r.strBody.size(), 0 ) && WinHttpReceiveResponse( hRequest, NULL ) ){
		DWORD nStatus = 0, cb = sizeof( nStatus );
		WinHttpQueryHeaders( hRequest, WINHTTP_QUERY_STATUS_CODE | WINHTTP_QUERY_FLAG_NUMBER, WINHTTP_HEADER_NAME_BY_INDEX, &nStatus, &cb, WINHTTP_NO_HEADER_INDEX );
		char buf[8192];
		DWORD dwRead = 0;
		BOOL bRead;
		while( ( bRead = WinHttpReadData( hRequest, buf, sizeof( buf ), &dwRead ) ) != FALSE && dwRead != 0 )  a.strBody.append( buf, dwRead );
		if( bRead )  a.nStatus = nStatus;   // 已收到完整的回應
	}
	if( hRequest != NULL )  WinHttpCloseHandle( hRequest );
	if( hConnect != NULL )  WinHttpCloseHandle( hConnect );
	WinHttpCloseHandle( hSession );
	return a;
}

// 此函式會再次在 EmEditor 的執行緒中執行。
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
	if( m_thread.joinable() )  return;   // 仍在等待回應
	const UINT_PTR nSize = Editor_GetSelTextW( hwndView, 0, NULL );
	if( nSize <= 1 )  return;   // 未選取任何內容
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
	r.bSecure = false;   // 僅適用於此電腦上的服務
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
		if( m_thread.joinable() )  m_thread.join();   // 執行緒必須在 DLL 卸載之前結束
		MSG msg;
		while( PeekMessage( &msg, m_hwndNotify, WM_FINISHED, WM_FINISHED, PM_REMOVE ) )  delete (CAnswer*)msg.lParam;   // 太晚收到的回應
		DestroyWindow( m_hwndNotify );
		m_hwndNotify = NULL;
		UnregisterClass( L"MyPluginNotify", EEGetInstanceHandle() );
	}
}
```

## 運作方式

1. `OnCommand` 會讀取選取的文字，並啟動執行緒。外掛程式等待期間，使用者可以繼續工作。
2. 執行緒會傳送要求，但不會呼叫 EmEditor 的任何函式。收到完整的回應之後，執行緒會將訊息傳送到外掛程式的隱藏視窗。
3. `OnAnswer` 會再次在 EmEditor 的執行緒中執行，因此可以插入文字。回應會取代當時選取的文字。如果使用者選擇了其他索引標籤，外掛程式就不會插入回應。
4. EmEditor 的視窗關閉時，外掛程式會等待執行緒結束。如果服務沒有回應，使用者必須等到 `WinHttpSetTimeouts` 中的時間限制結束，因此請設定較短的時間限制。

## 使用實際的服務

- 請將 `strHost` 設為伺服器的名稱，例如 `L"api.example.com"`，並刪除 `OnCommand` 中設定 `nPort` 和 `bSecure` 的兩行。這樣一來，外掛程式會使用 HTTPS，文字也會加密。
- 許多服務需要在標頭中提供金鑰，例如 `Authorization: Bearer` 加上金鑰。請將其新增為 `strHeaders` 的另一行。請不要將金鑰寫在原始程式碼中，而要讓使用者在[對話方塊](dialog)中輸入。
- 許多服務使用 JSON 接收和傳回資料。請使用 JSON 程式庫建立和讀取 JSON。如果您自行將文字放入 JSON 字串，引號、反斜線和換行字元會導致錯誤。
- 文字會離開使用者的電腦。請告訴使用者文字會傳送到哪個服務，並且只傳送必要的文字。

如果使用巨集就已足夠，請參閱[從網路取得資料 (教學)](../../macro/tutorial/tutorial_fetch)。EmEditor 也有自己的 [AI 功能](../../howto/ai/index)。

## 另請參閱

- [在背景執行耗時的工作 (教學)](thread)
- [自訂列中的網頁 (教學)](web_bar)
- [執行其他程式 (教學)](external_program)
- [編碼和換行字元 (教學)](encoding)
