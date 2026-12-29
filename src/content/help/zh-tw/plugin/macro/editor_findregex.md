# Editor\_FindRegex

用規則運算式搜尋一個字串。您能直接用該內嵌函式或明確地傳送 [EE\_FIND\_REGEX](../message/ee_find_regex) 訊息。

```cpp
BOOL Editor_FindRegex( HWND hwnd, FIND_REGEX_INFO_EX* pFindRegexInfo );
BOOL Editor_FindRegex( HWND hwnd, FIND_REGEX_INFO* pFindRegexInfo );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`pFindRegexInfo`

指標指向 [FIND\_REGEX\_INFO\_EX 結構](../structure/find_regex_info_ex) 或 [FIND\_REGEX\_INFO 結構](../structure/find_regex_info)。

## 返回值

如果一個符合指定規則運算式的字串被找到了，返回值是 TRUE。如果指定的規則運算式沒有被找到，返回值是 FALSE。如果規則運算式存在語法錯誤或其他嚴重錯誤，返回值為負值。

## 範例

以下範例會顯示選取文字中的所有數字。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const UINT_PTR nSize = Editor_GetSelTextW( hwndView, 0, NULL );
	if( nSize <= 1 )  return;   // 未選取任何內容
	std::vector<WCHAR> buf( nSize );
	Editor_GetSelTextW( hwndView, nSize, buf.data() );

	std::wstring str;
	LPCWSTR pszStart = NULL, pszEnd = NULL, pszNext = buf.data();
	do {
		FIND_REGEX_INFO fri = { 0 };
		fri.cbSize = sizeof( fri );
		fri.pszRegex = L"\\d+";
		fri.pszText = pszNext;
		fri.ppszStart = &pszStart;
		fri.ppszEnd = &pszEnd;
		fri.ppszNext = &pszNext;
		if( Editor_FindRegex( hwndView, &fri ) <= 0 )  break;   // 找不到，或發生錯誤
		str.append( pszStart, pszEnd );
		str += L"\n";
	} while( pszNext != NULL && *pszNext );
	MessageBoxW( hwndView, str.c_str(), L"My Plug-in", MB_OK );
}
```

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。

## 支援版本

支援 EmEditor 6.00 或之後的版本。
