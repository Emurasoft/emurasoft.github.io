# 可靠的外掛程式 (教學)

外掛程式在 EmEditor 內部執行。外掛程式中的錯誤可能會導致 EmEditor 關閉，使用者可能會遺失文字。本頁說明如何避免最常見的錯誤。若要尋找發生錯誤的位置，請參閱[如果外掛程式導致錯誤 (教學)](crash)。 {{win}}

## 攔截例外狀況

C++ 程式庫的函式會擲回例外狀況，例如記憶體不足時。請勿讓任何例外狀況離開您的類別的函式。

以下範例會加總所有行的數字。如果某一行不是數字，`std::stoull` 會擲回例外狀況。

```cpp
#include <stdexcept>

static UINT64 SumNumbers( HWND hwndView )
{
	UINT64 nSum = 0;
	const UINT_PTR nLines = Editor_GetLines( hwndView, POS_LOGICAL_W );
	for( UINT_PTR y = 0; y < nLines; y++ ){
		const std::wstring str = GetLine( hwndView, y );
		if( !str.empty() )  nSum += std::stoull( str );   // 如果該行不是數字，則會擲回例外狀況
	}
	return nSum;
}

void CMyFrame::OnCommand( HWND hwndView )
{
	try {
		Editor_SetStatusW( hwndView, std::to_wstring( SumNumbers( hwndView ) ).c_str() );
	}
	catch( const std::bad_alloc& ){
		MessageBoxW( m_hWnd, L"There is not enough memory.", L"My Plug-in", MB_OK | MB_ICONSTOP );
	}
	catch( const std::exception& ){
		MessageBoxW( m_hWnd, L"A line is not a number.", L"My Plug-in", MB_OK | MB_ICONSTOP );
	}
}
```

`GetLine` 函式位於[處理行 (教學)](lines)。

## 在事件中變更文字

外掛程式可以在 `EVENT_CHANGE` 傳送時變更文字。外掛程式處理事件期間，EmEditor 通常不會因外掛程式本身的變更而傳送新事件，因此不會出現無限迴圈。如果外掛程式需要根據這些變更進行處理，例如更新自訂列中的清單，請在同一個函式中完成。

以下範例會將每個全形空格取代為兩個空格。

```cpp
void CMyFrame::OnEvents( HWND hwndView, UINT nEvent, LPARAM lParam )
{
	if( !( nEvent & EVENT_CHANGE ) )  return;

	Editor_FindReplace( hwndView, FLAG_REPLACE_ALL | FLAG_FIND_CASE | FLAG_FIND_NO_PROMPT, L"\u3000", L"  ", NULL, NULL );
}
```

如果使用者選擇 **復原**，`EVENT_CHANGE` 會再次傳送，而此範例會再次取代文字。使用者無法復原這樣的變更。請只在文字絕對不能包含舊字元時才這樣做。

## 在 EmEditor 閒置時執行工作

每次按下按鍵時，都會傳送某些事件。請只記住內容已變更，等到 `EVENT_IDLE` 傳送時再執行工作。

```cpp
void CMyFrame::OnEvents( HWND hwndView, UINT nEvent, LPARAM lParam )
{
	if( nEvent & ( EVENT_CHANGE | EVENT_DOC_SEL_CHANGED ) ){
		m_bUpdate = true;    // 只記住已變更
	}
	if( ( nEvent & EVENT_IDLE ) && m_bUpdate ){
		m_bUpdate = false;
		WCHAR sz[80];
		swprintf_s( sz, L"%Iu lines", Editor_GetLines( hwndView, POS_LOGICAL_W ) );
		Editor_SetStatusW( hwndView, sz );
	}
}

void CMyFrame::OnCommand( HWND hwndView )
{
}
```

請將這一行加入類別：

```cpp
bool m_bUpdate = true;
```

## 檢查清單

- 請檢查 `Editor_GetLineW`、`Editor_GetTextW` 和其他使用緩衝區的函式的傳回值，並先取得緩衝區的大小。
- 路徑可能比 `MAX_PATH` 更長。`EI_GET_FILE_NAME_EX` 會傳回任何長度的路徑。請參閱 [STRING\_BUF](../structure/string_buf)。
- 請將結構的所有成員設為 0，並設定 `cbSize`：`COMPARE_INFO ci = { 0 }; ci.cbSize = sizeof( ci );`
- 請勿保留文件的索引。使用者移動或關閉索引標籤時，索引會變更。請保留控制代碼 (`HEEDOC`)。
- 請勿將 `hwndView` 保留在全域變數中，因為可能有多個視窗。請參閱[外掛程式和多個視窗 (教學)](windows)。
- `EVENT_CLOSE_FRAME` 傳送時，請終結視窗、停止計時器，並等待執行緒結束。
- 請使用空白的文件、唯讀檔案、多重選取、CSV 模式和快速檢視模式測試外掛程式。

## 另請參閱

- [建置和偵錯 (教學)](build_debug)
- [如果外掛程式無法運作 (教學)](troubleshoot)
- [在背景執行耗時的工作 (教學)](thread)
- [大型檔案 (教學)](large_files)
- [如果外掛程式導致錯誤 (教學)](crash)
- [提高外掛程式的速度 (教學)](speed)
