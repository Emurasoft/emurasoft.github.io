# 计时器和延迟执行 (教程)

有些工作不应在每次按键时都执行，而应在用户停止键入之后才开始。另一些工作则需要重复执行，例如每分钟一次。两者都需要计时器。 {{win}}

## 等待用户停止键入

下面的示例在最后一次更改的一秒之后计算文档的单词数。如果用户在这一秒之内再次键入，则重新开始计时。

在 `MyPlugin.h` 的顶部添加 `#include <map>`。将以下行添加到类中：

```cpp
UINT_PTR m_nTimer = 0;
void StartTimer();
void StopTimer();
void CountWords();
```

```cpp
constexpr UINT WAIT_TIME = 1000;   // 毫秒
static std::map<UINT_PTR, CMyFrame*> s_timers;   // 每个计时器所属的窗口

// Windows 在 EmEditor 的线程中调用此函数。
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
	StopTimer();   // 重新开始计时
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
		StopTimer();   // 否则，Windows 会调用已不存在的函数
		return;
	}
	if( nEvent & ( EVENT_CHANGE | EVENT_DOC_SEL_CHANGED ) )  StartTimer();
}
```

函数 `GetLine` 的代码在[处理行 (教程)](lines)中。

如果工作只需要几毫秒，使用 `EVENT_IDLE` 更简单，但该事件可能会在两次按键之间发生。如果工作量较大，请使用计时器。如果工作需要的时间超过大约十分之一秒，请使用[线程](thread)，因为计时器函数运行期间，用户无法键入。

## 重复执行工作

下面的示例每十秒检查一次文档，并显示文档已有多长时间没有保存。如果用户选择另一个标签，则重新开始计时。

```cpp
UINT_PTR m_nTimer = 0;
ULONGLONG m_nChanged = 0;
void Remind();
```

```cpp
constexpr UINT INTERVAL = 10 * 1000;   // 毫秒
static std::map<UINT_PTR, CMyFrame*> s_timers;   // 每个计时器所属的窗口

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
	if( nEvent & EVENT_DOC_SEL_CHANGED )  m_nChanged = 0;   // 另一个文档
	if( ( nEvent & EVENT_CLOSE_FRAME ) && m_nTimer != 0 ){
		KillTimer( NULL, m_nTimer );
		s_timers.erase( m_nTimer );
		m_nTimer = 0;
	}
}
```

## 规则

- 请像示例中那样，将 `SetTimer` 的窗口指定为 `NULL`。EmEditor 的窗口有自己的计时器。如果插件使用相同的窗口和相同的编号，就会替换 EmEditor 的计时器。
- 发生 `EVENT_CLOSE_FRAME` 时，请停止计时器。如果在停止之前卸载了 DLL，EmEditor 会崩溃。
- EmEditor 的每个窗口都有自己的计时器。通过映射 `s_timers` 可以找到窗口的对象。
- 宏运行期间，或者 EmEditor 执行耗时的命令期间，计时器函数不会运行。
- 计时器函数运行时，活动文档可能与启动计时器时不同。示例中的 `CountWords` 使用运行时的活动文档。
- 不要在重复运行的计时器函数中显示消息框。消息框打开期间，计时器会继续运行。
- 如果计时器函数中发生错误（例如未捕获的异常），不会显示任何内容，函数的其余部分也不会运行。如果计时器似乎没有起作用，请在[调试器](build_debug)中启动 EmEditor。

## 另请参阅

- [响应事件 (教程)](events)
- [事件的顺序 (教程)](event_order)
- [在后台执行耗时的工作 (教程)](thread)
- [插件和多个窗口 (教程)](windows)
