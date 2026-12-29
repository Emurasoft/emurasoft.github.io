# 大型檔案 (教學)

許多人使用 EmEditor，是因為它可以開啟非常大的檔案。處理小型檔案時沒有問題的外掛程式，如果檔案有好幾 GB，可能會變慢，或需要過多的記憶體。 {{win}}

## 哪種方式比較快

以下是使用 524,288 行的檔案測試所得的時間。每種方式都會計算以 `ERROR` 開頭的行數。

| 方式 | 時間 |
| --- | --- |
| 使用 `Editor_FindReplace` 搜尋一次 | 0.01 秒 |
| 使用 `Editor_GetTextW` 複製全部文字 | 0.01 秒 |
| 對每一行使用 `Editor_GetLineW` | 0.2 秒 |

- **搜尋**：不需要用來存放文字的記憶體，因此最適合大型檔案。
- **複製全部文字**：每個字元需要兩個位元組。對於 1 GB 的英文檔案，大約需要 2 GB 的記憶體。`Editor_GetTextW` 無法傳回超過大約 2,147,483,647 個字元的文字。
- **逐行讀取**：只需要少量的記憶體，而且您的程式碼可以對文字進行任何處理。

## 讓 EmEditor 計算

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	POINT_PTR pt;
	Editor_GetCaretPos( hwndView, POS_LOGICAL_W, &pt );
	UINT64 nTotal = 0;
	Editor_FindReplace( hwndView, FLAG_FIND_COUNT | FLAG_FIND_REG_EXP | FLAG_FIND_CASE | FLAG_FIND_NO_PROMPT, L"^ERROR", NULL, &nTotal, NULL );
	Editor_SetCaretPos( hwndView, POS_LOGICAL_W, &pt );   // 搜尋也會選取一個符合的字串
	WCHAR sz[80];
	swprintf_s( sz, L"%llu errors", nTotal );
	Editor_SetStatusW( hwndView, sz );
}
```

[`Editor_Sort`](../macro/editor_sort)、[`Editor_ManageDuplicates`](../macro/editor_manageduplicates)、[`Editor_Filter`](../macro/editor_filter) 和 [`Editor_Convert`](../macro/editor_convert) 等函式也適用於大型檔案。

## 逐行讀取

以下範例會對所有行使用同一個緩衝區，在狀態列上顯示進度，並在使用者按下 ESC 時停止。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const UINT_PTR nLines = Editor_GetLines( hwndView, POS_LOGICAL_W );
	UINT64 nTotal = 0;
	std::vector<WCHAR> buf( 4096 );
	for( UINT_PTR y = 0; y < nLines; y++ ){
		GET_LINE_INFO gli = { 0 };
		gli.flags = FLAG_LOGICAL;
		gli.yLine = y;
		const UINT_PTR nSize = Editor_GetLineW( hwndView, &gli, NULL );
		if( nSize > buf.size() )  buf.resize( nSize );   // 緩衝區會重複用於下一行
		gli.cch = buf.size();
		Editor_GetLineW( hwndView, &gli, buf.data() );
		if( wcsncmp( buf.data(), L"ERROR", 5 ) == 0 )  nTotal++;

		if( y % 100000 == 0 ){
			WCHAR sz[80];
			swprintf_s( sz, L"%d%%  (Press ESC to cancel)", (int)( y * 100 / nLines ) );
			Editor_SetStatusW( hwndView, sz );
			if( GetAsyncKeyState( VK_ESCAPE ) < 0 )  return;
		}
	}
	WCHAR sz[80];
	swprintf_s( sz, L"%llu errors", nTotal );
	Editor_SetStatusW( hwndView, sz );
}
```

## 使用較大的數字類型

檔案可能有超過 40 億行。請使用 `UINT_PTR` 或 `LONG_PTR` 表示行和位置，並使用 `UINT64` 表示數量。`int` 或 `UINT` 太小。如果編譯器顯示警告 C4244 或 C4267，請檢查是否有這樣的地方。

## 快速檢視模式和磁碟式模式

EmEditor 會以需要較少記憶體的方式開啟非常大的檔案。以下範例會顯示文件使用哪種方式。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const bool bFastView = Editor_Info( hwndView, EI_GET_FAST_VIEW, 0 ) > 0;
	const bool bLarge = Editor_Info( hwndView, EI_IS_LARGE_DOC, 0 ) != 0;
	const bool bReadOnly = Editor_Info( hwndView, EI_GET_READ_ONLY, 0 ) != 0;
	WCHAR sz[100];
	swprintf_s( sz, L"Fast View: %d, very large: %d, read-only: %d", bFastView, bLarge, bReadOnly );
	Editor_SetStatusW( hwndView, sz );
}
```

在快速檢視模式中，外掛程式可以使用相同的函式讀取和變更文字、移動游標以及搜尋。部分函式在此模式下無法使用，因此請檢查傳回值。

如果文件是唯讀的，變更不會有任何作用。在執行耗時的作業之前，請檢查 `EI_GET_READ_ONLY`。

## 另請參閱

- [處理行 (教學)](lines)
- [尋找和取代 (教學)](search)
- [在背景執行耗時的工作 (教學)](thread)
- [Editor\_Info](../macro/editor_info)
- [提高外掛程式的速度 (教學)](speed)
