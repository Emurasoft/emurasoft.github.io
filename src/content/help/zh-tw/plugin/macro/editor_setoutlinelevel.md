# Editor\_SetOutlineLevel

為指定的邏輯行設定大綱級別。您能直接用該內嵌函式或明確地傳送 [EE\_SET\_OUTLINE\_LEVEL](../message/ee_set_outline_level) 訊息。

```cpp
int Editor_SetOutlineLevel( HWND hwnd, INT_PTR nLogicalLine, int nLevel );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`nLogicalLine`

指定邏輯行，從零開始。

`nLevel`

指定一個大綱級別。第一個級別為 0，最大級別為 31。若要顯示級別，請在設定級別之後呼叫 [`Editor_ShowOutline`](editor_showoutline)。

## 返回值

返回值是舊的指定邏輯行的大綱級別。如果發生錯誤，返回值是 -1。如果文件以磁碟式模式開啟 (EI\_IS\_LARGE\_DOC 返回 TRUE) 或處於快速檢視模式，也會發生錯誤。

如果 EmEditor 的大綱顯示條或大綱導引已開啟，EmEditor 會自行計算級別，並取代您設定的級別。

## 範例

以下範例會建立文字的大綱：`# ` 是章節的開頭，`## ` 是小節的開頭。如果下一行的級別較高，該行就可以摺疊。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{

	int nLevel = 0;   // 最後一個標題下方文字的級別
	const UINT_PTR nLines = Editor_GetLines( hwndView, POS_LOGICAL_W );
	for( UINT_PTR y = 0; y < nLines; y++ ){
		WCHAR sz[8] = { 0 };
		GET_LINE_INFO gli = { 0 };
		gli.flags = FLAG_LOGICAL;
		gli.yLine = y;
		gli.cch = _countof( sz );   // 只需要行的開頭
		Editor_GetLineW( hwndView, &gli, sz );
		if( wcsncmp( sz, L"# ", 2 ) == 0 ){
			Editor_SetOutlineLevel( hwndView, y, 0 );
			nLevel = 1;
		}
		else if( wcsncmp( sz, L"## ", 3 ) == 0 ){
			Editor_SetOutlineLevel( hwndView, y, 1 );
			nLevel = 2;
		}
		else {
			Editor_SetOutlineLevel( hwndView, y, nLevel );
		}
	}
	Editor_ShowOutline( hwndView, SHOW_OUTLINE_SHOW );   // displays the new levels
}
```

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。

## 支援版本

支援 EmEditor 6.00 或之後的版本。
