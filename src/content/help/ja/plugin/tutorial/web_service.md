# Web サービスを使用する (チュートリアル)

プラグインでは、翻訳やチェックなどのために、インターネットや社内のサービスに文字列を送信し、その応答を挿入できます。このページでは、Windows に含まれている WinHTTP を使用します。 {{win}}

## テスト用のサービス

プラグインは、インターネットに接続しなくてもテストできます。Python がある場合は、次のスクリプトを `service.py` という名前で保存し、`python service.py` で実行します。このサービスは、受け取った文字列を大文字に変換して返します。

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

## クラス

`MyPlugin.h` の先頭に、`#include <memory>`、`#include <thread>`、`struct CAnswer;` を追加します。クラスに次の行を追加します。

```cpp
HWND m_hwndNotify = NULL;
std::thread m_thread;
void OnAnswer( const CAnswer& a );
```

## コード

このプラグインは、選択した文字列をサービスに送信し、応答で置き換えます。

```cpp
#include <winhttp.h>
#pragma comment( lib, "winhttp.lib" )

constexpr UINT WM_FINISHED = WM_APP + 1;

struct CRequest {
	std::wstring strHost;
	INTERNET_PORT nPort = INTERNET_DEFAULT_HTTPS_PORT;
	bool bSecure = true;
	std::wstring strPath;
	std::wstring strHeaders;   // 各行の末尾は \r\n
	std::string strBody;   // UTF-8
};

struct CAnswer {
	DWORD nStatus = 0;   // 200 は成功、0 は応答がなかったことを表す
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

// 要求を送信し、応答を待つ。この関数は、必ず自分で作成したスレッドで呼び出す。
static CAnswer SendRequest( const CRequest& r )
{
	CAnswer a;
	HINTERNET hSession = WinHttpOpen( L"MyPlugin/1.0", WINHTTP_ACCESS_TYPE_AUTOMATIC_PROXY, WINHTTP_NO_PROXY_NAME, WINHTTP_NO_PROXY_BYPASS, 0 );
	if( hSession == NULL )  return a;
	WinHttpSetTimeouts( hSession, 5000, 5000, 10000, 10000 );   // ミリ秒: 名前の解決、接続、送信、受信
	HINTERNET hConnect = WinHttpConnect( hSession, r.strHost.c_str(), r.nPort, 0 );
	HINTERNET hRequest = hConnect ? WinHttpOpenRequest( hConnect, L"POST", r.strPath.c_str(), NULL, WINHTTP_NO_REFERER, WINHTTP_DEFAULT_ACCEPT_TYPES, r.bSecure ? WINHTTP_FLAG_SECURE : 0 ) : NULL;
	if( hRequest != NULL && WinHttpSendRequest( hRequest, r.strHeaders.c_str(), (DWORD)-1, (LPVOID)r.strBody.data(), (DWORD)r.strBody.size(), (DWORD)r.strBody.size(), 0 ) && WinHttpReceiveResponse( hRequest, NULL ) ){
		DWORD nStatus = 0, cb = sizeof( nStatus );
		WinHttpQueryHeaders( hRequest, WINHTTP_QUERY_STATUS_CODE | WINHTTP_QUERY_FLAG_NUMBER, WINHTTP_HEADER_NAME_BY_INDEX, &nStatus, &cb, WINHTTP_NO_HEADER_INDEX );
		char buf[8192];
		DWORD dwRead = 0;
		BOOL bRead;
		while( ( bRead = WinHttpReadData( hRequest, buf, sizeof( buf ), &dwRead ) ) != FALSE && dwRead != 0 )  a.strBody.append( buf, dwRead );
		if( bRead )  a.nStatus = nStatus;   // 応答をすべて受信した
	}
	if( hRequest != NULL )  WinHttpCloseHandle( hRequest );
	if( hConnect != NULL )  WinHttpCloseHandle( hConnect );
	WinHttpCloseHandle( hSession );
	return a;
}

// この関数は、再び EmEditor のスレッドで実行される。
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
	if( m_thread.joinable() )  return;   // まだ応答を待っている
	const UINT_PTR nSize = Editor_GetSelTextW( hwndView, 0, NULL );
	if( nSize <= 1 )  return;   // 何も選択されていない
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
	r.bSecure = false;   // このコンピューターのサービスを使用する場合だけ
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
		if( m_thread.joinable() )  m_thread.join();   // DLL がアンロードされる前にスレッドを終了する必要がある
		MSG msg;
		while( PeekMessage( &msg, m_hwndNotify, WM_FINISHED, WM_FINISHED, PM_REMOVE ) )  delete (CAnswer*)msg.lParam;   // 遅れて届いた応答
		DestroyWindow( m_hwndNotify );
		m_hwndNotify = NULL;
		UnregisterClass( L"MyPluginNotify", EEGetInstanceHandle() );
	}
}
```

## コードの動作

1. `OnCommand` は、選択した文字列を取得し、スレッドを開始します。プラグインが応答を待っている間も、ユーザーは作業を続けることができます。
2. スレッドは、要求を送信します。EmEditor の関数は呼び出しません。応答をすべて受信すると、プラグインの非表示のウィンドウにメッセージを送ります。
3. `OnAnswer` は、再び EmEditor のスレッドで実行されるため、文字列を挿入できます。応答は、その時点で選択されている文字列を置き換えます。ユーザーが別のタブを選択していた場合は、挿入しません。
4. EmEditor のウィンドウが閉じられる時、プラグインはスレッドが終了するまで待ちます。サービスが応答しない場合、ユーザーは `WinHttpSetTimeouts` の制限時間が過ぎるまで待つことになるため、制限時間は短くしてください。

## 実際のサービスを使用する

- `strHost` に、`L"api.example.com"` のようにサーバーの名前を設定し、`OnCommand` で `nPort` と `bSecure` を設定している 2 行を削除します。これにより HTTPS が使用され、文字列は暗号化されて送信されます。
- 多くのサービスでは、`Authorization: Bearer` の後にキーを続けるなど、ヘッダーにキーが必要です。`strHeaders` に、別の行として追加してください。キーをソース コードに書かないでください。[ダイアログ ボックス](dialog)で、ユーザーが入力できるようにしてください。
- 多くのサービスでは、JSON で送信し、JSON で応答を受け取ります。JSON の作成と読み取りには、JSON ライブラリを使用してください。文字列をそのまま JSON の文字列に入れると、引用符、バックスラッシュ、改行が原因でエラーになります。
- 文字列は、ユーザーのコンピューターの外に送信されます。どのサービスに送信するかをユーザーに知らせ、必要な文字列だけを送信してください。

マクロで十分な場合は、[Web からデータを取得する (チュートリアル)](../../macro/tutorial/tutorial_fetch)を参照してください。EmEditor 自体にも、[AI 機能](../../howto/ai/index)があります。

## 関連項目

- [時間のかかる処理をバックグラウンドで実行する (チュートリアル)](thread)
- [カスタム バーに Web ページを表示する (チュートリアル)](web_bar)
- [ほかのプログラムを実行する (チュートリアル)](external_program)
- [エンコードと改行コードを処理する (チュートリアル)](encoding)
