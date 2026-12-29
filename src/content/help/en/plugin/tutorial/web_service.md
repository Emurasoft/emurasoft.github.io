# Using a Web Service (Tutorial)

A plug-in can send text to a service on the Internet or in your company, for example to translate or to check it, and insert the answer. This page uses WinHTTP, which is a part of Windows. {{win}}

## A Service for the Test

You can test the plug-in without the Internet. If you have Python, save this script as `service.py`, and run it with `python service.py`. It answers with the same text in uppercase.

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

## Class

At the top of `MyPlugin.h`, add `#include <memory>`, `#include <thread>`, and `struct CAnswer;`. Add these lines to the class:

```cpp
HWND m_hwndNotify = NULL;
std::thread m_thread;
void OnAnswer( const CAnswer& a );
```

## Code

The plug-in sends the selected text to the service, and replaces it with the answer.

```cpp
#include <winhttp.h>
#pragma comment( lib, "winhttp.lib" )

constexpr UINT WM_FINISHED = WM_APP + 1;

struct CRequest {
	std::wstring strHost;
	INTERNET_PORT nPort = INTERNET_DEFAULT_HTTPS_PORT;
	bool bSecure = true;
	std::wstring strPath;
	std::wstring strHeaders;   // each line ends with \r\n
	std::string strBody;   // UTF-8
};

struct CAnswer {
	DWORD nStatus = 0;   // 200 means success, 0 means that there was no answer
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

// Sends the request, and waits for the answer. Call this function only in a thread of your own.
static CAnswer SendRequest( const CRequest& r )
{
	CAnswer a;
	HINTERNET hSession = WinHttpOpen( L"MyPlugin/1.0", WINHTTP_ACCESS_TYPE_AUTOMATIC_PROXY, WINHTTP_NO_PROXY_NAME, WINHTTP_NO_PROXY_BYPASS, 0 );
	if( hSession == NULL )  return a;
	WinHttpSetTimeouts( hSession, 5000, 5000, 10000, 10000 );   // milliseconds: name, connection, send, receive
	HINTERNET hConnect = WinHttpConnect( hSession, r.strHost.c_str(), r.nPort, 0 );
	HINTERNET hRequest = hConnect ? WinHttpOpenRequest( hConnect, L"POST", r.strPath.c_str(), NULL, WINHTTP_NO_REFERER, WINHTTP_DEFAULT_ACCEPT_TYPES, r.bSecure ? WINHTTP_FLAG_SECURE : 0 ) : NULL;
	if( hRequest != NULL && WinHttpSendRequest( hRequest, r.strHeaders.c_str(), (DWORD)-1, (LPVOID)r.strBody.data(), (DWORD)r.strBody.size(), (DWORD)r.strBody.size(), 0 ) && WinHttpReceiveResponse( hRequest, NULL ) ){
		DWORD nStatus = 0, cb = sizeof( nStatus );
		WinHttpQueryHeaders( hRequest, WINHTTP_QUERY_STATUS_CODE | WINHTTP_QUERY_FLAG_NUMBER, WINHTTP_HEADER_NAME_BY_INDEX, &nStatus, &cb, WINHTTP_NO_HEADER_INDEX );
		char buf[8192];
		DWORD dwRead = 0;
		BOOL bRead;
		while( ( bRead = WinHttpReadData( hRequest, buf, sizeof( buf ), &dwRead ) ) != FALSE && dwRead != 0 )  a.strBody.append( buf, dwRead );
		if( bRead )  a.nStatus = nStatus;   // the answer is complete
	}
	if( hRequest != NULL )  WinHttpCloseHandle( hRequest );
	if( hConnect != NULL )  WinHttpCloseHandle( hConnect );
	WinHttpCloseHandle( hSession );
	return a;
}

// This function runs in the thread of EmEditor again.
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
	if( m_thread.joinable() )  return;   // still waiting for an answer
	const UINT_PTR nSize = Editor_GetSelTextW( hwndView, 0, NULL );
	if( nSize <= 1 )  return;   // nothing is selected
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
	r.bSecure = false;   // only for a service on this computer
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
		if( m_thread.joinable() )  m_thread.join();   // the thread must end before the DLL is unloaded
		MSG msg;
		while( PeekMessage( &msg, m_hwndNotify, WM_FINISHED, WM_FINISHED, PM_REMOVE ) )  delete (CAnswer*)msg.lParam;   // an answer that comes too late
		DestroyWindow( m_hwndNotify );
		m_hwndNotify = NULL;
		UnregisterClass( L"MyPluginNotify", EEGetInstanceHandle() );
	}
}
```

## How It Works

1. `OnCommand` reads the selected text, and starts a thread. The user can continue to work while the plug-in waits.
2. The thread sends the request. It does not call any function of EmEditor. When the answer is complete, it sends a message to a hidden window of the plug-in.
3. `OnAnswer` runs in the thread of EmEditor again, so it can insert the text. The answer replaces the text that is selected at this moment. If the user selected another tab, the plug-in does not insert it.
4. When the window of EmEditor is closed, the plug-in waits until the thread ends. If the service does not answer, the user has to wait until the time limits in `WinHttpSetTimeouts` are over, so keep them short.

## Use a Real Service

- Set `strHost` to the name of the server, for example `L"api.example.com"`, and delete the two lines in `OnCommand` that set `nPort` and `bSecure`. Then the plug-in uses HTTPS, and the text is encrypted.
- Many services need a key in a header, for example `Authorization: Bearer` and the key. Add it as another line to `strHeaders`. Do not write the key into the source code. Let the user enter it in a [dialog box](dialog).
- Many services expect and return JSON. Use a JSON library to create and to read it. If you put the text into a JSON string yourself, quotation marks, backslashes, and newlines cause errors.
- The text leaves the computer of the user. Tell the user which service gets it, and send only the text that is necessary.

If a macro is sufficient, see [Get Data from the Web (Tutorial)](../../macro/tutorial/tutorial_fetch). EmEditor also has its own [AI features](../../howto/ai/index).

## See Also

- [Long Work in the Background (Tutorial)](thread)
- [Web Page in a Custom Bar (Tutorial)](web_bar)
- [Running Other Programs (Tutorial)](external_program)
- [Encodings and Newlines (Tutorial)](encoding)
