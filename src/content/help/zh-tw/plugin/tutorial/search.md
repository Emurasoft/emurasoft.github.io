# 尋找和取代 (教學)

外掛程式可以使用 EmEditor 的搜尋功能。即使是非常大的檔案，搜尋也很快速，並且支援規則運算式。 {{win}}

## 在整個文件中取代

以下範例會使用規則運算式移除所有行尾的空格和 Tab，並顯示取代的數目。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	UINT64 nCount = 0;
	const HRESULT hr = Editor_FindReplace( hwndView, FLAG_REPLACE_ALL | FLAG_FIND_REG_EXP | FLAG_FIND_NO_PROMPT, L"[ \\t]+$", L"", &nCount, NULL );
	if( FAILED( hr ) )  return;
	WCHAR sz[80];
	swprintf_s( sz, L"%llu lines were changed.", nCount );
	Editor_SetStatusW( hwndView, sz );
}
```

旗標就是 **取代** 對話方塊中的選項。以下是一些重要的旗標：

| 旗標 | 意義 |
| --- | --- |
| `FLAG_FIND_CASE` | 區分大小寫。 |
| `FLAG_FIND_ONLY_WORD` | 只尋找完整的單字。 |
| `FLAG_FIND_REG_EXP` | 使用規則運算式。 |
| `FLAG_FIND_ESCAPE` | 使用 `\n` 和 `\t` 等逸出序列。 |
| `FLAG_REPLACE_SEL_ONLY` | 只在選取的文字中取代。 |
| `FLAG_REPLACE_ALL` | 取代所有符合的字串。 |
| `FLAG_FIND_NO_PROMPT` | 找不到時不顯示訊息。 |

在 C++ 字串中，反斜線必須寫兩次：規則運算式 `\d+` 要寫成 `L"\\d+"`。

## 移至下一個符合的字串

以下範例會選取下一個 `TODO`，並在最後一個之後從開頭重新開始。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	if( !Editor_FindW( hwndView, FLAG_FIND_NEXT | FLAG_FIND_CASE | FLAG_FIND_AROUND | FLAG_FIND_NO_PROMPT, L"TODO" ) ){
		Editor_SetStatusW( hwndView, L"No TODO was found." );
	}
}
```

## 搜尋外掛程式的字串

您也可以對不在文件中的字串使用規則運算式。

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
		if( !Editor_FindRegex( hwndView, &fri ) )  break;
		str.append( pszStart, pszEnd );
		str += L"\n";
	} while( pszNext != NULL && *pszNext );
	MessageBoxW( hwndView, str.c_str(), L"My Plug-in", MB_OK );
}
```

## 搜尋檔案

[`Editor_FindInFiles`](../macro/editor_findinfiles) 搜尋未開啟的檔案。EmEditor 會顯示相符項目，取代使用中的文件，因此此範例會先建立新文件。成員 `nTotalCount` 會傳回相符項目的數量。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	GREP_INFO_EX gi = { 0 };
	gi.cbSize = sizeof( gi );
	gi.nCP = CODEPAGE_UTF8;
	gi.nFlags = FLAG_FIND_CASE | FLAG_FIND_RECURSIVE | FLAG_FIND_IGNORE_BINARY;
	gi.pszFind = L"TODO";
	gi.pszPath = L"C:\\Projects\\*.txt";
	Editor_ExecCommand( hwndView, EEID_FILE_NEW );   // 結果會取代作用中的文件
	if( !Editor_FindInFiles( m_hWnd, &gi ) )  return;   // 使用者已停止搜尋

	WCHAR sz[80];
	swprintf_s( sz, L"%I64u matches", gi.nTotalCount );
	Editor_SetStatusW( m_hWnd, sz );
}
```

搜尋結束後，顯示相符項目的文件是使用中的文件。請使用 `m_hWnd` 處理該文件。每行包含路徑、行號和該行的文字。請在 `pszPath` 中指定要搜尋的資料夾和檔案類型。

## 另請參閱

- [Editor\_FindReplace](../macro/editor_findreplace)
- [Editor\_BatchFindReplace](../macro/editor_batchfindreplace)
- [Editor\_FindInFiles](../macro/editor_findinfiles)
- [規則運算式語法](../../howto/search/search_regexp_syntax)
- [書籤和大綱 (教學)](mark_text)
