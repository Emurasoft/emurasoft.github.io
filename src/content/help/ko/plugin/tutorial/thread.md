# 백그라운드에서 긴 작업 실행 (튜토리얼)

플러그 인이 작업하는 동안 사용자는 입력할 수 없습니다. 다운로드처럼 시간이 걸리는 작업은 다른 스레드에서 실행하십시오. {{win}}

## 규칙

- `Editor_...` 함수는 EmEditor의 스레드에서만 호출하십시오. 스레드를 시작하기 전에 텍스트를 읽고, 스레드가 끝난 후에 결과를 쓰십시오.
- 결과는 `PostMessage`를 사용하여 플러그 인의 창으로 보내십시오. 화면에 표시되지 않는 창으로 충분합니다.
- 창이 닫히면 스레드를 중지하십시오. 그렇지 않으면 스레드가 이미 언로드된 DLL의 코드를 실행하게 됩니다.

## 예시

```cpp
#include <thread>
#include <atomic>

static std::thread s_thread;
static std::atomic<bool> s_bStop{ false };
constexpr UINT WM_FINISHED = WM_APP + 1;

// 이 창은 스레드의 메시지를 받습니다. 이 함수는 다시 EmEditor의 스레드에서 실행됩니다.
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
	if( s_thread.joinable() )  return;   // 아직 작업 중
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
		for( int i = 0; i < 100 && !s_bStop; i++ ){   // 시간이 오래 걸리는 작업
			Sleep( 1 );
			nResult += i;
		}
		PostMessage( hwndNotify, WM_FINISHED, 0, nResult );
	} );
}

void CMyFrame::OnEvents( HWND hwndView, UINT nEvent, LPARAM lParam )
{
	if( ( nEvent & EVENT_CLOSE_FRAME ) && m_hwndNotify != NULL ){
		s_bStop = true;   // DLL이 언로드되기 전에 스레드가 끝나야 함
		if( s_thread.joinable() )  s_thread.join();
		DestroyWindow( m_hwndNotify );
		m_hwndNotify = NULL;
		UnregisterClass( L"MyPluginNotify", EEGetInstanceHandle() );
	}
}
```

클래스에 다음 줄을 추가합니다.

```cpp
HWND m_hwndNotify = NULL;
```

스레드가 실행되는 동안 사용자가 텍스트를 변경하거나 다른 탭을 선택할 수 있습니다. 문서의 핸들(`EI_GET_ACTIVE_DOC`)을 저장해 두고, 결과를 쓰기 전에 그 문서가 여전히 활성 문서인지 확인하십시오.

## 참조

- [이벤트 처리 (튜토리얼)](events)
- [문서와 파일 다루기 (튜토리얼)](documents)
- [다른 프로그램 실행 (튜토리얼)](external_program)
