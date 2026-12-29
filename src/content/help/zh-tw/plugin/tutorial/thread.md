# 在背景執行耗時的工作 (教學)

外掛程式執行工作時，使用者無法輸入文字。如果工作需要一段時間，例如下載，請在另一個執行緒中執行。 {{win}}

## 規則

- 請只在 EmEditor 的執行緒中呼叫 `Editor_...` 函式。請在啟動執行緒之前讀取文字，並在執行緒結束之後寫入結果。
- 請使用 `PostMessage` 將結果傳送到外掛程式的視窗。使用從不顯示的視窗即可。
- 視窗關閉時，請停止執行緒。否則，執行緒會執行已卸載的 DLL 的程式碼。

## 範例

```cpp
constexpr UINT WM_FINISHED = WM_APP + 1;

// 此視窗會接收執行緒的訊息。此函式會再次在 EmEditor 的執行緒中執行。
static LRESULT CALLBACK NotifyProc( HWND hwnd, UINT msg, WPARAM wParam, LPARAM lParam )
{
	if( msg == WM_FINISHED ){
		CMyFrame* pFrame = (CMyFrame*)GetWindowLongPtr( hwnd, GWLP_USERDATA );
		if( pFrame->m_thread.joinable() )  pFrame->m_thread.join();
		WCHAR sz[80];
		swprintf_s( sz, L"The result is %d.", (int)lParam );
		MessageBoxW( pFrame->m_hWnd, sz, L"My Plug-in", MB_OK );
		return 0;
	}
	return DefWindowProc( hwnd, msg, wParam, lParam );
}

void CMyFrame::OnCommand( HWND hwndView )
{
	if( m_thread.joinable() )  return;   // 仍在執行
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
	m_bStop = false;
	const HWND hwndNotify = m_hwndNotify;
	m_thread = std::thread( [this, hwndNotify]() {
		int nResult = 0;
		for( int i = 0; i < 100 && !m_bStop; i++ ){   // 耗時的工作
			Sleep( 1 );
			nResult += i;
		}
		PostMessage( hwndNotify, WM_FINISHED, 0, nResult );
	} );
}

void CMyFrame::OnEvents( HWND hwndView, UINT nEvent, LPARAM lParam )
{
	if( ( nEvent & EVENT_CLOSE_FRAME ) && m_hwndNotify != NULL ){
		m_bStop = true;   // 執行緒必須在 DLL 卸載之前結束
		if( m_thread.joinable() )  m_thread.join();
		DestroyWindow( m_hwndNotify );
		m_hwndNotify = NULL;
		UnregisterClass( L"MyPluginNotify", EEGetInstanceHandle() );
	}
}
```

請在 `MyPlugin.h` 中包含 `<thread>` 和 `<atomic>`，並將這些行加入類別：

```cpp
HWND m_hwndNotify = NULL;
std::thread m_thread;
std::atomic<bool> m_bStop{ false };
```

每個視窗都有自己的執行緒，因此關閉一個視窗不會停止另一個視窗的工作。

執行緒執行期間，使用者可能會變更文字或選擇其他索引標籤。請保留文件的控制代碼 (`EI_GET_ACTIVE_DOC`)，並在寫入結果之前，檢查該文件是否仍是使用中的文件。

## 另請參閱

- [回應事件 (教學)](events)
- [處理文件和檔案 (教學)](documents)
- [執行其他程式 (教學)](external_program)
- [計時器和延後執行的工作 (教學)](timer)
- [使用 Web 服務 (教學)](web_service)
- [提高外掛程式的速度 (教學)](speed)
