# Timers and Delayed Work (Tutorial)

Some work should not start at each key, but only after the user stops typing. Other work should be repeated, for example every minute. Both need a timer. {{win}}

## Wait Until the User Stops Typing

The following example counts the words of the document one second after the last change. If the user types again before the second is over, the waiting time begins again.

At the top of `MyPlugin.h`, add `#include <map>`. Add these lines to the class:

```cpp
UINT_PTR m_nTimer = 0;
void StartTimer();
void StopTimer();
void CountWords();
```

```cpp
constexpr UINT WAIT_TIME = 1000;   // milliseconds
static std::map<UINT_PTR, CMyFrame*> s_timers;   // the window that each timer belongs to

// Windows calls this function in the thread of EmEditor.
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
	StopTimer();   // the waiting time begins again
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
		StopTimer();   // otherwise, Windows calls a function that no longer exists
		return;
	}
	if( nEvent & ( EVENT_CHANGE | EVENT_DOC_SEL_CHANGED ) )  StartTimer();
}
```

The function `GetLine` is in [Working with Lines (Tutorial)](lines).

`EVENT_IDLE` is easier if the work takes only a few milliseconds, but it can come between two keys. For more work, use the timer. If the work takes longer than about a tenth of a second, use a [thread](thread), because the user cannot type while the timer function runs.

## Repeat Some Work

The following example checks the document every ten seconds, and shows how long it has not been saved. If the user selects another tab, the time begins again.

```cpp
UINT_PTR m_nTimer = 0;
ULONGLONG m_nChanged = 0;
void Remind();
```

```cpp
constexpr UINT INTERVAL = 10 * 1000;   // milliseconds
static std::map<UINT_PTR, CMyFrame*> s_timers;   // the window that each timer belongs to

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
	if( nEvent & EVENT_DOC_SEL_CHANGED )  m_nChanged = 0;   // another document
	if( ( nEvent & EVENT_CLOSE_FRAME ) && m_nTimer != 0 ){
		KillTimer( NULL, m_nTimer );
		s_timers.erase( m_nTimer );
		m_nTimer = 0;
	}
}
```

## Rules

- Use `NULL` for the window of `SetTimer`, as in the examples. EmEditor has its own timers for its windows. If your plug-in uses the same window and the same number, it replaces a timer of EmEditor.
- Stop the timer when `EVENT_CLOSE_FRAME` comes. If the DLL is unloaded before, EmEditor crashes.
- Each window of EmEditor has its own timer. The map `s_timers` finds the object of the window.
- The timer function does not run while a macro runs, or while EmEditor works on a long command.
- In the timer function, another document can be active than when the timer started. The example `CountWords` uses the document that is active now.
- Do not show a message box in a timer function that repeats. The timer continues to run while the box is open.
- If an error occurs in the timer function, such as an exception that you do not catch, nothing is displayed. The rest of the function does not run. If a timer seems to do nothing, start EmEditor in the [debugger](build_debug).

## See Also

- [Responding to Events (Tutorial)](events)
- [Order of the Events (Tutorial)](event_order)
- [Long Work in the Background (Tutorial)](thread)
- [Plug-ins and Several Windows (Tutorial)](windows)
