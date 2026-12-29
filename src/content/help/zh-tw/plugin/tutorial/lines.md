# 處理行 (教學)

文件由行組成，第一行的編號是 0。 {{win}}

## 讀取所有行

此範例會計算空行的數目。`GetLine` 函式在許多外掛程式中都很實用。

```cpp
static std::wstring GetLine( HWND hwndView, UINT_PTR y )
{
	GET_LINE_INFO gli = { 0 };
	gli.flags = FLAG_LOGICAL;
	gli.yLine = y;
	gli.cch = Editor_GetLineW( hwndView, &gli, NULL );   // 大小，包含空字元
	std::vector<WCHAR> buf( gli.cch + 1 );
	Editor_GetLineW( hwndView, &gli, buf.data() );
	return std::wstring( buf.data() );
}

void CMyFrame::OnCommand( HWND hwndView )
{
	const UINT_PTR nLines = Editor_GetLines( hwndView, POS_LOGICAL_W );
	UINT_PTR nEmpty = 0;
	for( UINT_PTR y = 0; y < nLines; y++ ){
		if( GetLine( hwndView, y ).empty() )  nEmpty++;
	}
	WCHAR sz[100];
	swprintf_s( sz, L"%Iu of %Iu lines are empty.", nEmpty, nLines );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

`FLAG_LOGICAL` 表示即使長行在視窗中換行顯示，也算作一行。請參閱[文字中的位置 (教學)](positions)。

## 變更所有行

此範例會在每一行的行首插入「> 」。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_Redraw( hwndView, FALSE );   // 變更期間不繪製
	Editor_Info( hwndView, EI_COMBINE_HISTORY, TRUE );   // 將所有變更合併為一次復原
	for( UINT_PTR y = Editor_GetLines( hwndView, POS_LOGICAL_W ); y-- > 0; ){
		POINT_PTR pt = { 0, (LONG_PTR)y };
		Editor_SetCaretPosEx( hwndView, POS_LOGICAL_W, &pt, FALSE );
		Editor_InsertW( hwndView, L"> ", true );
	}
	Editor_Info( hwndView, EI_COMBINE_HISTORY, FALSE );
	Editor_Redraw( hwndView, TRUE );
}
```

- 迴圈從最後一行執行到第一行。這樣一來，即使您插入或刪除行，變更文字也不會移動尚未處理的行。
- [`Editor_Redraw`](../macro/editor_redraw) 會停止繪製視窗。這會讓外掛程式的速度快很多。
- `EI_COMBINE_HISTORY` 會合併所有變更，因此使用者只需要執行一次 **復原**。請務必在最後將其設為 FALSE。

如果文件有很多行，逐行插入會很慢。這種情況下，請在字串中建立新的文字，然後一次插入，或使用規則運算式。下面這一行程式碼的作用與上述範例相同，但不會變更最後一個換行字元之後的空行：

```cpp
Editor_FindReplace( hwndView, FLAG_REPLACE_ALL | FLAG_FIND_REG_EXP | FLAG_FIND_NO_PROMPT, L"^", L"> ", NULL, NULL );
```

## 另請參閱

- [Editor\_GetLineW](../macro/editor_getlinew)
- [Editor\_GetLines](../macro/editor_getlines)
- [Editor\_Info](../macro/editor_info)
- [大型檔案 (教學)](large_files)
- [實用的輔助函式 (教學)](helpers)
