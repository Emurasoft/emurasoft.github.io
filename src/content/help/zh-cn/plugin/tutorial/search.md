# 查找和替换 (教程)

插件可以使用 EmEditor 的搜索功能。即使在非常大的文件中，它也很快，并且支持正则表达式。 {{win}}

## 在整个文档中替换

下面的示例使用正则表达式删除所有行末尾的空格和制表符，并显示替换的次数。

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

这些标志就是 **替换** 对话框中的选项。以下是一些重要的标志：

| 标志 | 含义 |
| --- | --- |
| `FLAG_FIND_CASE` | 匹配大小写。 |
| `FLAG_FIND_ONLY_WORD` | 只查找整个单词。 |
| `FLAG_FIND_REG_EXP` | 使用正则表达式。 |
| `FLAG_FIND_ESCAPE` | 使用转义序列，例如 `\n` 和 `\t`。 |
| `FLAG_REPLACE_SEL_ONLY` | 只在所选文本中替换。 |
| `FLAG_REPLACE_ALL` | 替换所有匹配项。 |
| `FLAG_FIND_NO_PROMPT` | 找不到匹配项时不显示消息。 |

在 C++ 字符串中，反斜杠必须写两次：正则表达式 `\d+` 要写成 `L"\\d+"`。

## 移动到下一个匹配项

下面的示例选择下一个 `TODO`，到达最后一个之后，再从开头重新开始。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	if( !Editor_FindW( hwndView, FLAG_FIND_NEXT | FLAG_FIND_CASE | FLAG_FIND_AROUND | FLAG_FIND_NO_PROMPT, L"TODO" ) ){
		Editor_SetStatusW( hwndView, L"No TODO was found." );
	}
}
```

## 在插件的字符串中搜索

你也可以对文档以外的字符串使用正则表达式。

下面的示例显示所选文本中的所有数字。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const UINT_PTR nSize = Editor_GetSelTextW( hwndView, 0, NULL );
	if( nSize <= 1 )  return;   // 没有选择任何内容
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

## 搜索文件

[`Editor_FindInFiles`](../macro/editor_findinfiles) 搜索未打开的文件。EmEditor 会显示匹配项来取代活动文档，因此示例会先新建一个文档。成员 `nTotalCount` 返回匹配项的数量。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	GREP_INFO_EX gi = { 0 };
	gi.cbSize = sizeof( gi );
	gi.nCP = CODEPAGE_UTF8;
	gi.nFlags = FLAG_FIND_CASE | FLAG_FIND_RECURSIVE | FLAG_FIND_IGNORE_BINARY;
	gi.pszFind = L"TODO";
	gi.pszPath = L"C:\\Projects\\*.txt";
	Editor_ExecCommand( hwndView, EEID_FILE_NEW );   // 结果会替换活动文档
	if( !Editor_FindInFiles( m_hWnd, &gi ) )  return;   // 用户停止了搜索

	WCHAR sz[80];
	swprintf_s( sz, L"%I64u matches", gi.nTotalCount );
	Editor_SetStatusW( m_hWnd, sz );
}
```

搜索结束后，显示匹配项的文档是活动文档。请使用 `m_hWnd` 处理该文档。每行包含路径、行号和该行的文本。请在 `pszPath` 中指定要搜索的文件夹和文件类型。

## 另请参阅

- [Editor\_FindReplace](../macro/editor_findreplace)
- [Editor\_BatchFindReplace](../macro/editor_batchfindreplace)
- [Editor\_FindInFiles](../macro/editor_findinfiles)
- [正则表达式语法](../../howto/search/search_regexp_syntax)
- [书签和大纲 (教程)](mark_text)
