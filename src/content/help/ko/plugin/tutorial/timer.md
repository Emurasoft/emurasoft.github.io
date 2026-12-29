# 타이머와 지연 실행 (튜토리얼)

키를 누를 때마다 실행하지 않고 사용자가 입력을 멈춘 후에만 실행해야 하는 작업이 있습니다. 1분마다 실행하는 것처럼 반복해야 하는 작업도 있습니다. 두 경우 모두 타이머가 필요합니다. {{win}}

## 사용자가 입력을 멈출 때까지 기다리려면

다음 예시는 마지막으로 변경하고 1초가 지나면 문서의 단어 수를 셉니다. 1초가 지나기 전에 사용자가 다시 입력하면 대기 시간이 처음부터 다시 시작됩니다.

`MyPlugin.h`의 맨 위에 `#include <map>`을 추가합니다. 클래스에 다음 줄을 추가합니다.

```cpp
UINT_PTR m_nTimer = 0;
void StartTimer();
void StopTimer();
void CountWords();
```

```cpp
constexpr UINT WAIT_TIME = 1000;   // 밀리초
static std::map<UINT_PTR, CMyFrame*> s_timers;   // 각 타이머가 속한 창

// Windows가 EmEditor의 스레드에서 이 함수를 호출합니다.
static void CALLBACK OnTimer( HWND, UINT, UINT_PTR nTimer, DWORD )
{
	const auto it = s_timers.find( nTimer );
	if( it == s_timers.end() )  return;
	CMyFrame* pFrame = it->second;
	pFrame->StopTimer();
	pFrame->CountWords();
}

void CMyFrame::StartTimer()
{
	StopTimer();   // 대기 시간이 처음부터 다시 시작됨
	m_nTimer = SetTimer( NULL, 0, WAIT_TIME, OnTimer );
	if( m_nTimer != 0 )  s_timers[m_nTimer] = this;
}

void CMyFrame::StopTimer()
{
	if( m_nTimer == 0 )  return;
	KillTimer( NULL, m_nTimer );
	s_timers.erase( m_nTimer );
	m_nTimer = 0;
}

void CMyFrame::CountWords()
{
	const UINT_PTR nLines = Editor_GetLines( m_hWnd, POS_LOGICAL_W );
	UINT64 nWords = 0;
	for( UINT_PTR y = 0; y < nLines; y++ ){
		bool bInWord = false;
		for( const WCHAR c : GetLine( m_hWnd, y ) ){
			const bool bLetter = iswalnum( c ) != 0;
			if( bLetter && !bInWord )  nWords++;
			bInWord = bLetter;
		}
	}
	WCHAR sz[80];
	swprintf_s( sz, L"%llu words", nWords );
	Editor_SetStatusW( m_hWnd, sz );
}

void CMyFrame::OnCommand( HWND hwndView )
{
	CountWords();
}

void CMyFrame::OnEvents( HWND hwndView, UINT nEvent, LPARAM lParam )
{
	if( nEvent & EVENT_CLOSE_FRAME ){
		StopTimer();   // 중지하지 않으면 Windows가 더 이상 존재하지 않는 함수를 호출함
		return;
	}
	if( nEvent & ( EVENT_CHANGE | EVENT_DOC_SEL_CHANGED ) )  StartTimer();
}
```

`GetLine` 함수는 [줄 다루기 (튜토리얼)](lines)에 있습니다.

작업이 몇 밀리초 만에 끝나면 `EVENT_IDLE`이 더 간단하지만, 이 이벤트는 키를 하나 누르고 다음 키를 누르기 전에도 발생할 수 있습니다. 시간이 더 걸리는 작업에는 타이머를 사용하십시오. 작업에 약 10분의 1초보다 오래 걸리면 [스레드](thread)를 사용하십시오. 타이머 함수가 실행되는 동안에는 사용자가 입력할 수 없기 때문입니다.

## 작업을 반복하려면

다음 예시는 10초마다 문서를 확인하고, 문서가 저장되지 않은 채로 얼마나 지났는지 표시합니다. 사용자가 다른 탭을 선택하면 시간을 처음부터 다시 셉니다.

```cpp
UINT_PTR m_nTimer = 0;
ULONGLONG m_nChanged = 0;
void Remind();
```

```cpp
constexpr UINT INTERVAL = 10 * 1000;   // 밀리초
static std::map<UINT_PTR, CMyFrame*> s_timers;   // 각 타이머가 속한 창

static void CALLBACK OnTimer( HWND, UINT, UINT_PTR nTimer, DWORD )
{
	const auto it = s_timers.find( nTimer );
	if( it != s_timers.end() )  it->second->Remind();
}

void CMyFrame::Remind()
{
	if( !Editor_GetModified( m_hWnd ) ){
		m_nChanged = 0;
		return;
	}
	const ULONGLONG nNow = GetTickCount64();
	if( m_nChanged == 0 )  m_nChanged = nNow;
	WCHAR sz[80];
	swprintf_s( sz, L"Not saved for %llu minutes", ( nNow - m_nChanged ) / 60000 );
	Editor_SetStatusW( m_hWnd, sz );
}

void CMyFrame::OnEvents( HWND hwndView, UINT nEvent, LPARAM lParam )
{
	if( nEvent & EVENT_CREATE_FRAME ){
		m_nTimer = SetTimer( NULL, 0, INTERVAL, OnTimer );
		if( m_nTimer != 0 )  s_timers[m_nTimer] = this;
	}
	if( nEvent & EVENT_DOC_SEL_CHANGED )  m_nChanged = 0;   // 다른 문서
	if( ( nEvent & EVENT_CLOSE_FRAME ) && m_nTimer != 0 ){
		KillTimer( NULL, m_nTimer );
		s_timers.erase( m_nTimer );
		m_nTimer = 0;
	}
}
```

## 규칙

- 예시와 같이 `SetTimer`의 창에는 `NULL`을 사용하십시오. EmEditor도 자체 창에 타이머를 사용합니다. 플러그 인이 같은 창과 같은 번호를 사용하면 EmEditor의 타이머를 대체하게 됩니다.
- `EVENT_CLOSE_FRAME`이 발생하면 타이머를 중지하십시오. 타이머를 중지하기 전에 DLL이 언로드되면 EmEditor가 비정상적으로 종료됩니다.
- EmEditor의 창마다 별도의 타이머가 있습니다. 맵 `s_timers`에서 해당 창의 개체를 찾습니다.
- 매크로가 실행되는 동안이나 EmEditor가 오래 걸리는 명령을 처리하는 동안에는 타이머 함수가 실행되지 않습니다.
- 타이머 함수가 실행될 때는 타이머를 시작했을 때와 다른 문서가 활성 문서일 수 있습니다. 예시의 `CountWords`는 실행되는 시점의 활성 문서를 사용합니다.
- 반복되는 타이머 함수에서는 메시지 상자를 표시하지 마십시오. 메시지 상자가 열려 있는 동안에도 타이머는 계속 실행됩니다.
- 처리하지 않은 예외와 같은 오류가 타이머 함수에서 발생해도 아무것도 표시되지 않습니다. 함수의 나머지 부분은 실행되지 않습니다. 타이머가 아무 일도 하지 않는 것처럼 보이면 [디버거](build_debug)에서 EmEditor를 시작하십시오.

## 참조

- [이벤트 처리 (튜토리얼)](events)
- [이벤트의 순서 (튜토리얼)](event_order)
- [백그라운드에서 긴 작업 실행 (튜토리얼)](thread)
- [플러그 인과 여러 창 (튜토리얼)](windows)
