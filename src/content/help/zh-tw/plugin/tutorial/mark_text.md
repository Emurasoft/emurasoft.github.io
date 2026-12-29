# 書籤和大綱 (教學)

外掛程式可以使用書籤向使用者指出哪些行很重要。如果有大綱，使用者就可以隱藏文字的細節。 {{win}}

## 使用搜尋設定書籤

以下範例會在包含 `TODO` 或 `FIXME` 的每一行設定書籤。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_FindReplace( hwndView, FLAG_FIND_BOOKMARK | FLAG_FIND_REG_EXP | FLAG_FIND_CASE | FLAG_FIND_NO_PROMPT, L"TODO|FIXME", NULL, NULL, NULL );

	WCHAR sz[80];
	swprintf_s( sz, L"%Id lines have a bookmark.", (INT_PTR)Editor_Info( hwndView, EI_GET_BOOKMARK_COUNT, 0 ) );
	Editor_SetStatusW( hwndView, sz );
}
```

## 在您選擇的行設定書籤

`EEID_BOOKMARK_SET` 和 `EEID_BOOKMARK_RESET` 命令會處理游標所在的行，因此請先移動游標。

以下範例會在超過 80 個字元的所有行設定書籤，並移除其他所有行的書籤。

```cpp
static void SetBookmark( HWND hwndView, UINT_PTR y, bool bSet )
{
	POINT_PTR pt = { 0, (LONG_PTR)y };
	Editor_SetCaretPos( hwndView, POS_LOGICAL_W, &pt );
	Editor_ExecCommand( hwndView, bSet ? EEID_BOOKMARK_SET : EEID_BOOKMARK_RESET );
}

void CMyFrame::OnCommand( HWND hwndView )
{
	POINT_PTR ptOrg;
	Editor_GetCaretPos( hwndView, POS_LOGICAL_W, &ptOrg );
	Editor_Redraw( hwndView, FALSE );
	const UINT_PTR nLines = Editor_GetLines( hwndView, POS_LOGICAL_W );
	for( UINT_PTR y = 0; y < nLines; y++ ){
		SetBookmark( hwndView, y, GetLine( hwndView, y ).length() > 80 );
	}
	Editor_SetCaretPos( hwndView, POS_LOGICAL_W, &ptOrg );
	Editor_Redraw( hwndView, TRUE );
}
```

`GetLine` 函式位於[處理行 (教學)](lines)。

## 讀取書籤

以下範例會將所有有書籤的行寫入 **輸出列**。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	std::wstring str;
	INT_PTR y = -1;   // 從第一行之前開始
	while( ( y = Editor_Info( hwndView, EI_GET_NEXT_BOOKMARK, y ) ) >= 0 ){
		str += L"Line " + std::to_wstring( y + 1 ) + L": " + GetLine( hwndView, y ) + L"\r\n";
	}
	Editor_OutputString( hwndView, str.c_str(), FLAG_OPEN_OUTPUT | FLAG_CLEAR_OUTPUT );
}
```

若要移除文件的所有書籤，請執行 `EEID_BOOKMARK_CLEAR` 命令。

## 建立大綱

行的大綱級別是一個數字。級別較高的行，屬於其上方最近一個級別較低的行。使用者可以使用左側的按鈕將這些行摺疊。

以下範例會將以冒號結尾的每一行作為區段的開頭。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	// 以冒號結尾的行是區段的開頭。
	const UINT_PTR nLines = Editor_GetLines( hwndView, POS_LOGICAL_W );
	std::vector<BYTE> aLevels( nLines );
	BYTE nLevel = 0;
	for( UINT_PTR y = 0; y < nLines; y++ ){
		const std::wstring str = GetLine( hwndView, y );
		const bool bSection = !str.empty() && str.back() == L':';
		if( bSection )  nLevel = 1;
		aLevels[y] = bSection ? 0 : nLevel;
	}
	Editor_ShowOutline( hwndView, SHOW_OUTLINE_SHOW );
	Editor_SetOutlineArray( hwndView, 0, nLines, aLevels.data() );
}
```

若要在每次變更之後重新建立大綱，請在 [`EVENT_IDLE`](events) 傳送時執行這項工作。

## 另請參閱

- [尋找和取代 (教學)](search)
- [Editor\_SetOutlineArray](../macro/editor_setoutlinearray)
- [Editor\_SetOutlineLevel](../macro/editor_setoutlinelevel)
- [書籤類別](../../cmd/bookmarks/index)
