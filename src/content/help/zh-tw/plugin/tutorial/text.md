# 讀取和變更文字 (教學)

大多數外掛程式會讀取文字、變更文字，然後將文字寫回。請使用下列範例取代[您的第一個外掛程式 (教學)](first_plugin)的 `OnCommand` 函式。 {{win}}

## 變更選取的文字

此範例會在選取的文字前後加上引號。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const UINT_PTR nSize = Editor_GetSelTextW( hwndView, 0, NULL );
	std::vector<WCHAR> buf( nSize + 1 );
	Editor_GetSelTextW( hwndView, buf.size(), buf.data() );

	std::wstring str = L"\"";
	str += buf.data();
	str += L"\"";
	Editor_InsertW( hwndView, str.c_str(), true );
}
```

許多函式都以這種方式使用：先以大小 0 呼叫函式，函式會傳回緩衝區所需的大小。然後再以緩衝區呼叫一次。無論文字有多長，這種方式都很安全。

[`Editor_InsertW`](../macro/editor_insertw) 會取代選取的文字。如果沒有選取任何文字，則會插入文字。[`Editor_InsertStringW`](../macro/editor_insertstringw) 的作用相同，但在覆寫模式下，也會覆寫游標或選取範圍之後的字元。

## 變更全部文字

此範例會將所有 Tab 取代為四個空格。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const UINT_PTR nSize = Editor_GetTextW( hwndView, 0, NULL );
	std::vector<WCHAR> buf( nSize + 1 );
	if( Editor_GetTextW( hwndView, buf.size(), buf.data() ) == 0 )  return;

	std::wstring strOut;
	for( LPCWSTR p = buf.data(); *p; p++ ){
		if( *p == L'\t' )  strOut += L"    ";
		else strOut += *p;
	}
	Editor_ExecCommand( hwndView, EEID_EDIT_SELECT_ALL );
	Editor_InsertW( hwndView, strOut.c_str(), true );
}
```

只有在沒有作用中的篩選，且文件沒有標題行時，才能使用這種方式。`Editor_GetTextW` 也會傳回 CSV 文件的標題行和被篩選隱藏的行，但 `EEID_EDIT_SELECT_ALL` 不會選取這些行，因此它們會在文件中出現兩次。

若只要將一個字串取代為另一個字串，使用 [`Editor_FindReplace`](../macro/editor_findreplace) 函式更簡單，也更快速。只有在搜尋無法完成變更時，才需要讀取全部文字。對於 1 GB 的檔案，這樣的複本需要超過 2 GB 的記憶體，因此如果檔案可能很大，請以[行](lines)為單位處理。

## 文字中的換行字元

`Editor_GetTextW` 和 `Editor_GetSelTextW` 會依照文件中的原樣傳回換行字元：CR+LF、僅 LF 或僅 CR。插入文字時，如果最後一個參數為 `true`，文字的換行字元會變更為文件的換行字元。如果沒有指定，則會依照原樣插入。

## 另請參閱

- [處理行 (教學)](lines)
- [尋找和取代 (教學)](search)
- [Editor\_GetSelTextW](../macro/editor_getseltextw)
- [復原和大量變更 (教學)](undo)
- [實用的輔助函式 (教學)](helpers)
- [剪貼簿和剪貼簿歷史記錄 (教學)](clipboard)
- [實用的簡短外掛程式 (教學)](recipes)
