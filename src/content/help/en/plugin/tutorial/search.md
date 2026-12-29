# Finding and Replacing (Tutorial)

A plug-in can use the search of EmEditor. It is fast even in very large files, and supports regular expressions. {{win}}

## Replace in the Whole Document

The following example removes the spaces and tabs at the end of all lines with a regular expression, and displays the number of replacements.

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

The flags are the options of the **Replace** dialog box. Some important flags are:

| Flag | Meaning |
| --- | --- |
| `FLAG_FIND_CASE` | Matches cases. |
| `FLAG_FIND_ONLY_WORD` | Finds only whole words. |
| `FLAG_FIND_REG_EXP` | Uses regular expressions. |
| `FLAG_FIND_ESCAPE` | Uses escape sequences such as `\n` and `\t`. |
| `FLAG_REPLACE_SEL_ONLY` | Replaces only in the selected text. |
| `FLAG_REPLACE_ALL` | Replaces all matches. |
| `FLAG_FIND_NO_PROMPT` | Does not show a message if nothing is found. |

In C++ strings, a backslash must be written twice: the regular expression `\d+` is `L"\\d+"`.

## Move to the Next Match

The following example selects the next `TODO`, and starts again from the beginning after the last one.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	if( !Editor_FindW( hwndView, FLAG_FIND_NEXT | FLAG_FIND_CASE | FLAG_FIND_AROUND | FLAG_FIND_NO_PROMPT, L"TODO" ) ){
		Editor_SetStatusW( hwndView, L"No TODO was found." );
	}
}
```

## Search a String of the Plug-in

You can also use regular expressions for a string that is not in the document.

The following example displays all numbers in the selected text.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const UINT_PTR nSize = Editor_GetSelTextW( hwndView, 0, NULL );
	if( nSize <= 1 )  return;   // nothing is selected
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

## Search Files

[`Editor_FindInFiles`](../macro/editor_findinfiles) searches files that are not open. EmEditor shows the matches in place of the active document, so the example creates a new document first. The member `nTotalCount` returns how many matches there are.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	GREP_INFO_EX gi = { 0 };
	gi.cbSize = sizeof( gi );
	gi.nCP = CODEPAGE_UTF8;
	gi.nFlags = FLAG_FIND_CASE | FLAG_FIND_RECURSIVE | FLAG_FIND_IGNORE_BINARY;
	gi.pszFind = L"TODO";
	gi.pszPath = L"C:\\Projects\\*.txt";
	Editor_ExecCommand( hwndView, EEID_FILE_NEW );   // the matches replace the active document
	if( !Editor_FindInFiles( m_hWnd, &gi ) )  return;   // the user stopped the search

	WCHAR sz[80];
	swprintf_s( sz, L"%I64u matches", gi.nTotalCount );
	Editor_SetStatusW( m_hWnd, sz );
}
```

After the search, the document with the matches is the active document. Use `m_hWnd` to work with it. Each line has the path, the line number, and the text of the line. `pszPath` specifies the folder and the types of the files.

## See Also

- [Editor\_FindReplace](../macro/editor_findreplace)
- [Editor\_BatchFindReplace](../macro/editor_batchfindreplace)
- [Editor\_FindInFiles](../macro/editor_findinfiles)
- [Regular Expression Syntax](../../howto/search/search_regexp_syntax)
- [Bookmarks and Outlines (Tutorial)](mark_text)
