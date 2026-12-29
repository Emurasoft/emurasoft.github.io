# 웹 서비스 사용 (튜토리얼)

플러그 인은 번역이나 검사 등을 위해 인터넷이나 회사 내의 서비스에 텍스트를 보내고, 그 응답을 삽입할 수 있습니다. 이 페이지에서는 Windows에 포함되어 있는 WinHTTP를 사용합니다. {{win}}

## 테스트용 서비스

인터넷 없이도 플러그 인을 테스트할 수 있습니다. Python이 있으면 다음 스크립트를 `service.py`로 저장하고 `python service.py`로 실행하십시오. 이 서비스는 받은 텍스트를 대문자로 바꾸어 반환합니다.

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

## 클래스

`MyPlugin.h`의 맨 위에 `#include <memory>`, `#include <thread>`, `struct CAnswer;`를 추가합니다. 클래스에 다음 줄을 추가합니다.

```cpp
HWND m_hwndNotify = NULL;
std::thread m_thread;
void OnAnswer( const CAnswer& a );
```

## 코드

이 플러그 인은 선택한 텍스트를 서비스에 보내고, 그 텍스트를 응답으로 바꿉니다.

```cpp
#include <winhttp.h>
#pragma comment( lib, "winhttp.lib" )

constexpr UINT WM_FINISHED = WM_APP + 1;

struct CRequest {
	std::wstring strHost;
	INTERNET_PORT nPort = INTERNET_DEFAULT_HTTPS_PORT;
	bool bSecure = true;
	std::wstring strPath;
	std::wstring strHeaders;   // 각 줄은 \r\n으로 끝남
	std::string strBody;   // UTF-8
};

struct CAnswer {
	DWORD nStatus = 0;   // 200은 성공, 0은 응답이 없었음을 뜻함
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

// 요청을 보내고 응답을 기다립니다. 이 함수는 직접 만든 스레드에서만 호출하십시오.
static CAnswer SendRequest( const CRequest& r )
{
	CAnswer a;
	HINTERNET hSession = WinHttpOpen( L"MyPlugin/1.0", WINHTTP_ACCESS_TYPE_AUTOMATIC_PROXY, WINHTTP_NO_PROXY_NAME, WINHTTP_NO_PROXY_BYPASS, 0 );
	if( hSession == NULL )  return a;
	WinHttpSetTimeouts( hSession, 5000, 5000, 10000, 10000 );   // 밀리초: 이름 확인, 연결, 보내기, 받기
	HINTERNET hConnect = WinHttpConnect( hSession, r.strHost.c_str(), r.nPort, 0 );
	HINTERNET hRequest = hConnect ? WinHttpOpenRequest( hConnect, L"POST", r.strPath.c_str(), NULL, WINHTTP_NO_REFERER, WINHTTP_DEFAULT_ACCEPT_TYPES, r.bSecure ? WINHTTP_FLAG_SECURE : 0 ) : NULL;
	if( hRequest != NULL && WinHttpSendRequest( hRequest, r.strHeaders.c_str(), (DWORD)-1, (LPVOID)r.strBody.data(), (DWORD)r.strBody.size(), (DWORD)r.strBody.size(), 0 ) && WinHttpReceiveResponse( hRequest, NULL ) ){
		DWORD nStatus = 0, cb = sizeof( nStatus );
		WinHttpQueryHeaders( hRequest, WINHTTP_QUERY_STATUS_CODE | WINHTTP_QUERY_FLAG_NUMBER, WINHTTP_HEADER_NAME_BY_INDEX, &nStatus, &cb, WINHTTP_NO_HEADER_INDEX );
		char buf[8192];
		DWORD dwRead = 0;
		BOOL bRead;
		while( ( bRead = WinHttpReadData( hRequest, buf, sizeof( buf ), &dwRead ) ) != FALSE && dwRead != 0 )  a.strBody.append( buf, dwRead );
		if( bRead )  a.nStatus = nStatus;   // 응답을 모두 받았음
	}
	if( hRequest != NULL )  WinHttpCloseHandle( hRequest );
	if( hConnect != NULL )  WinHttpCloseHandle( hConnect );
	WinHttpCloseHandle( hSession );
	return a;
}

// 이 함수는 다시 EmEditor의 스레드에서 실행됩니다.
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
	if( m_thread.joinable() )  return;   // 아직 응답을 기다리는 중
	const UINT_PTR nSize = Editor_GetSelTextW( hwndView, 0, NULL );
	if( nSize <= 1 )  return;   // 선택한 텍스트가 없음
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
	r.bSecure = false;   // 이 컴퓨터의 서비스에만 사용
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
		if( m_thread.joinable() )  m_thread.join();   // DLL이 언로드되기 전에 스레드가 끝나야 함
		MSG msg;
		while( PeekMessage( &msg, m_hwndNotify, WM_FINISHED, WM_FINISHED, PM_REMOVE ) )  delete (CAnswer*)msg.lParam;   // 너무 늦게 도착한 응답
		DestroyWindow( m_hwndNotify );
		m_hwndNotify = NULL;
		UnregisterClass( L"MyPluginNotify", EEGetInstanceHandle() );
	}
}
```

## 작동 방식

1. `OnCommand`는 선택한 텍스트를 읽고 스레드를 시작합니다. 플러그 인이 기다리는 동안에도 사용자는 작업을 계속할 수 있습니다.
2. 스레드는 요청을 보냅니다. 스레드에서는 EmEditor의 함수를 호출하지 않습니다. 응답을 모두 받으면 플러그 인의 숨겨진 창으로 메시지를 보냅니다.
3. `OnAnswer`는 다시 EmEditor의 스레드에서 실행되므로 텍스트를 삽입할 수 있습니다. 응답은 그 시점에 선택되어 있는 텍스트를 대체합니다. 사용자가 다른 탭을 선택했으면 플러그 인은 응답을 삽입하지 않습니다.
4. EmEditor의 창을 닫으면 플러그 인은 스레드가 끝날 때까지 기다립니다. 서비스가 응답하지 않으면 사용자는 `WinHttpSetTimeouts`의 제한 시간이 지날 때까지 기다려야 하므로 제한 시간을 짧게 지정하십시오.

## 실제 서비스를 사용하려면

- `strHost`를 `L"api.example.com"`과 같은 서버의 이름으로 설정하고, `OnCommand`에서 `nPort`와 `bSecure`를 설정하는 두 줄을 삭제하십시오. 그러면 HTTPS가 사용되어 텍스트가 암호화됩니다.
- 많은 서비스에는 헤더에 키가 필요합니다. 예를 들면 `Authorization: Bearer` 뒤에 키를 씁니다. 이 헤더를 `strHeaders`에 한 줄 더 추가하십시오. 소스 코드에는 키를 쓰지 마십시오. 사용자가 [대화 상자](dialog)에서 키를 입력하게 하십시오.
- 많은 서비스는 JSON을 받고 JSON을 반환합니다. JSON을 만들고 읽을 때는 JSON 라이브러리를 사용하십시오. 텍스트를 JSON 문자열에 직접 넣으면 따옴표, 백슬래시, 개행 때문에 오류가 발생합니다.
- 텍스트가 사용자의 컴퓨터 밖으로 전송됩니다. 어느 서비스로 보내는지 사용자에게 알리고, 필요한 텍스트만 보내십시오.

매크로로 충분하면 [웹에서 데이터 가져오기 (튜토리얼)](../../macro/tutorial/tutorial_fetch)을 참조하십시오. EmEditor에는 자체 [AI 기능](../../howto/ai/index)도 있습니다.

## 참조

- [백그라운드에서 긴 작업 실행 (튜토리얼)](thread)
- [사용자 지정 모음에 웹 페이지 표시 (튜토리얼)](web_bar)
- [다른 프로그램 실행 (튜토리얼)](external_program)
- [인코딩과 개행 (튜토리얼)](encoding)
