# 時間のかかる処理をバックグラウンドで実行する (チュートリアル)

プラグインの処理中、ユーザーは文字を入力できません。ダウンロードなど、すぐに終わらない処理は、別のスレッドで実行してください。 {{win}}

## 注意事項

- `Editor_...` 関数は、EmEditor のスレッドだけで呼び出してください。文字列はスレッドを開始する前に取得し、結果はスレッドが終了した後に書き込みます。
- 結果は、`PostMessage` でプラグインのウィンドウに送ります。画面に表示されないウィンドウで十分です。
- ウィンドウが閉じられる時に、スレッドを停止してください。停止しないと、既にアンロードされた DLL のコードをスレッドが実行することになります。

## 例

```cpp
#include <thread>
#include <atomic>

static std::thread s_thread;
static std::atomic<bool> s_bStop{ false };
constexpr UINT WM_FINISHED = WM_APP + 1;

// このウィンドウがスレッドからのメッセージを受け取る。この関数は EmEditor のスレッドで実行される。
static LRESULT CALLBACK NotifyProc( HWND hwnd, UINT msg, WPARAM wParam, LPARAM lParam )
{
	if( msg == WM_FINISHED ){
		if( s_thread.joinable() )  s_thread.join();
		CMyFrame* pFrame = (CMyFrame*)GetWindowLongPtr( hwnd, GWLP_USERDATA );
		WCHAR sz[80];
		swprintf_s( sz, L"The result is %d.", (int)lParam );
		MessageBoxW( pFrame->m_hWnd, sz, L"My Plug-in", MB_OK );
		return 0;
	}
	return DefWindowProc( hwnd, msg, wParam, lParam );
}

void CMyFrame::OnCommand( HWND hwndView )
{
	if( s_thread.joinable() )  return;   // まだ処理中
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
	s_bStop = false;
	const HWND hwndNotify = m_hwndNotify;
	s_thread = std::thread( [hwndNotify]() {
		int nResult = 0;
		for( int i = 0; i < 100 && !s_bStop; i++ ){   // 時間のかかる処理
			Sleep( 1 );
			nResult += i;
		}
		PostMessage( hwndNotify, WM_FINISHED, 0, nResult );
	} );
}

void CMyFrame::OnEvents( HWND hwndView, UINT nEvent, LPARAM lParam )
{
	if( ( nEvent & EVENT_CLOSE_FRAME ) && m_hwndNotify != NULL ){
		s_bStop = true;   // DLL がアンロードされる前にスレッドを終了する必要がある
		if( s_thread.joinable() )  s_thread.join();
		DestroyWindow( m_hwndNotify );
		m_hwndNotify = NULL;
		UnregisterClass( L"MyPluginNotify", EEGetInstanceHandle() );
	}
}
```

クラスに次の行を追加します。

```cpp
HWND m_hwndNotify = NULL;
```

スレッドの実行中に、ユーザーが文書の内容を変更したり、別のタブを選択したりする場合があります。文書のハンドルを保存しておき (`EI_GET_ACTIVE_DOC`)、結果を書き込む前に、その文書がまだアクティブかどうかを確認してください。

## 関連項目

- [イベントに応答する (チュートリアル)](events)
- [文書とファイルを処理する (チュートリアル)](documents)
- [ほかのプログラムを実行する (チュートリアル)](external_program)
