# Editor\_MatchRegex

決定一個字串是否與一個指定的規則運算式相符合。您能直接用該內嵌函式或明確地傳送 [EE\_MATCH\_REGEX](../message/ee_match_regex) 訊息。

```cpp
int Editor_MatchRegex( HWND hwnd, MATCH_REGEX_INFO_EX* pMatchRegexInfo );
int Editor_MatchRegex( HWND hwnd, MATCH_REGEX_INFO* pMatchRegexInfo );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`pMatchRegexInfo`

指標至 [MATCH\_REGEX\_INFO\_EX 結構](../structure/match_regex_info_ex) 或 [MATCH\_REGEX\_INFO 結構](../structure/match_regex_info)。

## 返回值

如果一個字串與指定的規則運算式相符合，返回值是 TRUE。如果一個字串與指定的規則運算式不符合，返回值是 FALSE。如果規則運算式有語法錯誤或存在另一個嚴重錯誤，返回值是 -1。

## 範例

以下範例會檢查目前的行是否為 `2026-12-28` 這樣的日期。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	POINT_PTR pt;
	Editor_GetCaretPos( hwndView, POS_LOGICAL_W, &pt );
	GET_LINE_INFO gli = { 0 };
	gli.flags = FLAG_LOGICAL;
	gli.yLine = pt.y;
	gli.cch = Editor_GetLineW( hwndView, &gli, NULL );
	std::vector<WCHAR> buf( gli.cch + 1 );
	Editor_GetLineW( hwndView, &gli, buf.data() );

	MATCH_REGEX_INFO_EX mri = { 0 };
	mri.cbSize = sizeof( mri );
	mri.nFlags = FLAG_FIND_CASE;
	mri.pszRegex = L"^\\d{4}-\\d{2}-\\d{2}$";
	mri.pszText = buf.data();
	const int nResult = Editor_MatchRegex( hwndView, &mri );
	MessageBoxW( hwndView, nResult > 0 ? L"This is a date." : L"This is not a date.", L"My Plug-in", MB_OK );
}
```

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。

## 支援版本

支援 EmEditor 6.00 或之後的版本。
