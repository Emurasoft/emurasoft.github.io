# 在后台执行耗时的工作 (教程)

插件工作时，用户无法键入。如果工作不能很快完成（例如下载），请在另一个线程中执行。 {{win}}

## 规则

- 只在 EmEditor 的线程中调用 `Editor_...` 函数。请在启动线程之前读取文本，并在线程结束之后写入结果。
- 使用 `PostMessage` 将结果发送到插件的窗口。使用一个从不显示的窗口就足够了。
- 窗口关闭时，请停止线程。否则，线程会运行已卸载的 DLL 中的代码。

## 示例

```cpp
constexpr UINT WM_FINISHED = WM_APP + 1;

// 此窗口接收线程的消息。该函数重新在 EmEditor 的线程中运行。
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
	if( m_thread.joinable() )  return;   // 仍在工作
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
		for( int i = 0; i < 100 && !m_bStop; i++ ){   // 耗时的工作
			Sleep( 1 );
			nResult += i;
		}
		PostMessage( hwndNotify, WM_FINISHED, 0, nResult );
	} );
}

void CMyFrame::OnEvents( HWND hwndView, UINT nEvent, LPARAM lParam )
{
	if( ( nEvent & EVENT_CLOSE_FRAME ) && m_hwndNotify != NULL ){
		m_bStop = true;   // 线程必须在卸载 DLL 之前结束
		if( m_thread.joinable() )  m_thread.join();
		DestroyWindow( m_hwndNotify );
		m_hwndNotify = NULL;
		UnregisterClass( L"MyPluginNotify", EEGetInstanceHandle() );
	}
}
```

在 `MyPlugin.h` 中包含 `<thread>` 和 `<atomic>`，并将以下行添加到类中：

```cpp
HWND m_hwndNotify = NULL;
std::thread m_thread;
std::atomic<bool> m_bStop{ false };
```

每个窗口都有自己的线程，因此关闭一个窗口不会停止另一个窗口的工作。

线程运行时，用户可能会更改文本或选择其他标签页。请保存文档的句柄 (`EI_GET_ACTIVE_DOC`)，并在写入结果之前检查它是否仍是活动文档。

## 另请参阅

- [响应事件 (教程)](events)
- [处理文档和文件 (教程)](documents)
- [运行其他程序 (教程)](external_program)
- [计时器和延迟执行 (教程)](timer)
- [使用 Web 服务 (教程)](web_service)
- [提高插件的速度 (教程)](speed)
