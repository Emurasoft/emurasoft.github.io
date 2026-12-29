# 提高外掛程式的速度 (教學)

處理小型檔案時沒有問題的外掛程式，遇到 100,000 行的檔案時可能會變慢。原因通常只是幾行程式碼。本頁說明哪些方式比較快。這些範例使用[實用的輔助函式 (教學)](helpers)的 `EditorHelpers.h` 檔案。 {{win}}

## 只變更文字一次

以下範例會在每一行的行首插入 `> `。程式碼很容易閱讀，但速度很慢，因為 EmEditor 會針對每一行移動游標、繪製文字，並記錄一次 **復原** 的步驟。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const UINT_PTR nLines = Editor_GetLines( hwndView, POS_LOGICAL_W );
	for( UINT_PTR y = 0; y < nLines; y++ ){
		MoveCursor( hwndView, 0, y );
		InsertText( hwndView, L"> " );
	}
}
```

以下範例的結果相同。它會讀取全部文字，在記憶體中建立新的文字，然後一次插入。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const std::wstring str = GetText( hwndView );
	std::wstring strNew;
	strNew.reserve( str.length() + str.length() / 4 );
	size_t nStart = 0;
	for( ;; ){
		const size_t nEnd = str.find( L'\n', nStart );
		strNew += L"> ";
		strNew.append( str, nStart, nEnd == std::wstring::npos ? nEnd : nEnd + 1 - nStart );
		if( nEnd == std::wstring::npos )  break;
		nStart = nEnd + 1;
	}
	Editor_ExecCommand( hwndView, EEID_EDIT_SELECT_ALL );
	InsertText( hwndView, strNew );   // 只有一次變更，也只有一次復原
}
```

如果 EmEditor 本身就能進行變更，只要呼叫一次函式就已足夠：

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_FindReplace( hwndView, FLAG_REPLACE_ALL | FLAG_FIND_REG_EXP | FLAG_FIND_NO_PROMPT, L"^", L"> ", NULL, NULL );
}
```

以下是在一台高速電腦上測試所得的時間。在其他電腦上，數字會不同，但相對的差異大致相同。

| 方式 | 10,000 行 | 100,000 行 |
| --- | --- | --- |
| 每一行變更一次 | 8.5 秒 | 未測量 |
| 每一行變更一次，並使用 `Editor_Redraw` | 1.2 秒 | 9.5 秒 |
| 讀取全部文字，然後一次插入 | 0.005 秒 | 0.03 秒 |
| `Editor_FindReplace` | 0.005 秒 | 0.03 秒 |

- 如果外掛程式必須分別變更許多位置，請使用 `EditorHelpers.h` 的 `CManyChanges` 類別。它會使用 [`Editor_Redraw`](../macro/editor_redraw) 停止繪製，並將變更合併為一次 **復原**。
- 如果只變更部分文字，請只選取並取代該部分。取代全部文字時，書籤可能會消失。
- 如需搜尋函式的說明，請參閱[尋找和取代 (教學)](search)。

## 只讀取文字一次

如果只需要幾行，適合使用 [`Editor_GetLineW`](../macro/editor_getlinew)。如果需要所有行，請使用 [`Editor_GetTextW`](../macro/editor_gettextw) 讀取全部文字，然後在記憶體中逐一處理。對於 1,000,000 行，這種方式只需要 0.12 秒，而不是 1.2 秒。

以下範例會尋找最長的行。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const std::wstring str = GetText( hwndView );
	size_t nLine = 1, nLongest = 1, cchLongest = 0;
	for( LPCWSTR p = str.c_str(); ; nLine++ ){
		const size_t cch = wcscspn( p, L"\r\n" );   // 行的長度
		if( cch > cchLongest ){
			cchLongest = cch;
			nLongest = nLine;
		}
		p += cch;
		if( *p == 0 )  break;
		p += ( p[0] == L'\r' && p[1] == L'\n' ) ? 2 : 1;   // CR+LF 是一個換行字元
	}
	SetStatus( hwndView, L"Line %Iu is the longest line (%Iu characters).", nLongest, cchLongest );
}
```

全部文字的每個字元需要 2 個位元組的記憶體。如果檔案非常大，請分段讀取文字。請參閱[大型檔案 (教學)](large_files)。

## 不要在每個事件中執行工作

每次按下按鍵和每次移動游標時，都會執行 `OnEvents`。如果此函式需要很長的時間，輸入文字就會變慢。

- 請先檢查 `nEvent`。如果不是您需要的事件，請立即結束函式。
- 如果必須根據文字計算，請在事件中只記住文字已變更，等到 `EVENT_IDLE` 傳送時，或最後一次變更之後過一段時間再計算。請參閱[可靠的外掛程式 (教學)](reliable)和[計時器和延後執行的工作 (教學)](timer)。
- `QueryStatus` 也會經常執行。請傳回已知的值，不要在此函式中讀取檔案。

## 耗時的工作

如果工作仍然需要超過一秒，請將計算移到執行緒，讓使用者可以繼續工作。執行緒不可以使用文件。請參閱[在背景執行耗時的工作 (教學)](thread)。

## 測量時間

請在變更程式碼之前和之後測量時間。請使用外掛程式的發行版本，因為偵錯版本慢得多。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	LARGE_INTEGER nFrequency, nStart, nEnd;
	QueryPerformanceFrequency( &nFrequency );
	QueryPerformanceCounter( &nStart );

	const std::wstring str = GetText( hwndView );   // 要測量的程式碼

	QueryPerformanceCounter( &nEnd );
	SetStatus( hwndView, L"%.1f ms", ( nEnd.QuadPart - nStart.QuadPart ) * 1000.0 / nFrequency.QuadPart );
}
```

Visual Studio 的分析工具會顯示哪個函式花費時間。請從 **偵錯** 功能表選擇 **效能分析工具** 來啟動。

## 另請參閱

- [大型檔案 (教學)](large_files)
- [在背景執行耗時的工作 (教學)](thread)
- [復原和大量變更 (教學)](undo)
- [可靠的外掛程式 (教學)](reliable)
