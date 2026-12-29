# 計時器和延後執行的工作 (教學)

有些工作不應該在每次按下按鍵時執行，而應該等到使用者停止輸入之後才執行。有些工作則需要重複執行，例如每分鐘執行一次。這兩種情況都需要計時器。 {{win}}

## 等到使用者停止輸入

以下範例會在最後一次變更的一秒之後，計算文件的單字數。如果使用者在一秒之內再次輸入，就會重新開始等待。

在 `MyPlugin.h` 的頂端加入 `#include <map>`。請將下列幾行加入類別：

```cpp
UINT_PTR m_nTimer = 0;
void StartTimer();
void StopTimer();
void CountWords();
```

```cpp
constexpr UINT WAIT_TIME = 1000;   // 毫秒
static std::map<UINT_PTR, CMyFrame*> s_timers;   // 每個計時器所屬的視窗

// Windows 會在 EmEditor 的執行緒中呼叫此函式。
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
	StopTimer();   // 重新開始等待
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
		StopTimer();   // 否則 Windows 會呼叫已不存在的函式
		return;
	}
	if( nEvent & ( EVENT_CHANGE | EVENT_DOC_SEL_CHANGED ) )  StartTimer();
}
```

`GetLine` 函式位於[處理行 (教學)](lines)。

如果工作只需要幾毫秒，使用 `EVENT_IDLE` 比較簡單，但此事件可能會在兩次按鍵之間傳送。如果工作較多，請使用計時器。如果工作需要的時間超過大約十分之一秒，請使用[執行緒](thread)，因為計時器函式執行期間，使用者無法輸入文字。

## 重複執行工作

以下範例會每十秒檢查一次文件，並顯示文件已經多久沒有儲存。如果使用者選取另一個索引標籤，則會重新開始計時。

```cpp
UINT_PTR m_nTimer = 0;
ULONGLONG m_nChanged = 0;
void Remind();
```

```cpp
constexpr UINT INTERVAL = 10 * 1000;   // 毫秒
static std::map<UINT_PTR, CMyFrame*> s_timers;   // 每個計時器所屬的視窗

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
	if( nEvent & EVENT_DOC_SEL_CHANGED )  m_nChanged = 0;   // 已切換到其他文件
	if( ( nEvent & EVENT_CLOSE_FRAME ) && m_nTimer != 0 ){
		KillTimer( NULL, m_nTimer );
		s_timers.erase( m_nTimer );
		m_nTimer = 0;
	}
}
```

## 規則

- 請如同範例，將 `SetTimer` 的視窗設為 `NULL`。EmEditor 的視窗有自己的計時器。如果外掛程式使用相同的視窗和相同的編號，就會取代 EmEditor 的計時器。
- 收到 `EVENT_CLOSE_FRAME` 時，請停止計時器。如果 DLL 在計時器停止之前卸載，EmEditor 會當機。
- EmEditor 的每個視窗都有自己的計時器。`s_timers` 對應表可用來尋找視窗的物件。
- 巨集執行期間，或 EmEditor 執行耗時的命令期間，不會執行計時器函式。
- 執行計時器函式時，使用中的文件可能與計時器啟動時不同。`CountWords` 範例會使用當時使用中的文件。
- 請不要在重複執行的計時器函式中顯示訊息方塊。訊息方塊開啟期間，計時器仍會繼續執行。
- 如果計時器函式中發生錯誤（例如未攔截的例外狀況），不會顯示任何內容，函式的其餘部分也不會執行。如果計時器似乎沒有作用，請在[偵錯工具](build_debug)中啟動 EmEditor。

## 另請參閱

- [回應事件 (教學)](events)
- [事件的順序 (教學)](event_order)
- [在背景執行耗時的工作 (教學)](thread)
- [外掛程式和多個視窗 (教學)](windows)
