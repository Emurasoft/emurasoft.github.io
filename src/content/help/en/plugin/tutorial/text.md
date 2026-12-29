# Reading and Changing Text (Tutorial)

Most plug-ins read text, change it, and write it back. Replace the function `OnCommand` of [Your First Plug-in (Tutorial)](first_plugin) with these examples. {{win}}

## Change the Selected Text

This example encloses the selected text in quotation marks.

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

Many functions work in this way: call the function with the size 0 first, and it returns the size that the buffer needs. Then call it again with the buffer. This is safe for a text of any length.

[`Editor_InsertW`](../macro/editor_insertw) replaces the selected text, or inserts the text if nothing is selected. [`Editor_InsertStringW`](../macro/editor_insertstringw) does the same, but in Overwrite mode it also overwrites the characters after the cursor or the selection.

## Change the Whole Text

This example replaces all tabs with four spaces.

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

Use this way only if no filter is active and the document has no heading lines. `Editor_GetTextW` also returns the heading lines of a CSV document and the lines that a filter hides, but `EEID_EDIT_SELECT_ALL` does not select them, so they would be in the document twice.

To replace one string with another, the function [`Editor_FindReplace`](../macro/editor_findreplace) is easier and faster. Use the whole text only for changes that a search cannot do. A file of 1 GB needs more than 2 GB of memory for such a copy, so work with [lines](lines) if the files can be large.

## Newlines in the Text

`Editor_GetTextW` and `Editor_GetSelTextW` return the newlines as they are in the document: CR+LF, LF only, or CR only. When you insert text, the last parameter `true` changes the newlines of the text to the newlines of the document. Without it, they are inserted as they are.

## See Also

- [Working with Lines (Tutorial)](lines)
- [Finding and Replacing (Tutorial)](search)
- [Editor\_GetSelTextW](../macro/editor_getseltextw)
- [Undo and Many Changes (Tutorial)](undo)
- [Useful Helper Functions (Tutorial)](helpers)
- [Clipboard and Clipboard History (Tutorial)](clipboard)
- [Useful Short Plug-ins (Tutorial)](recipes)
