# 读取和更改文本 (教程)

大多数插件会读取文本，进行更改，然后将其写回。请用以下示例替换[你的第一个插件 (教程)](first_plugin)中的函数 `OnCommand`。 {{win}}

## 更改所选文本

此示例在所选文本的两侧加上引号。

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

许多函数都这样使用：先以大小 0 调用函数，函数会返回缓冲区所需的大小，然后用该缓冲区再次调用。这种方法对任何长度的文本都是安全的。

[`Editor_InsertW`](../macro/editor_insertw) 会替换所选文本；如果没有选择文本，则插入文本。[`Editor_InsertStringW`](../macro/editor_insertstringw) 的作用相同，但在改写模式下，它还会改写光标或选区后面的字符。

## 更改整个文本

此示例将所有制表符替换为四个空格。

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

请仅在没有应用筛选器并且文档没有标题行时使用这种方法。`Editor_GetTextW` 还会返回 CSV 文档的标题行和被筛选器隐藏的行，但 `EEID_EDIT_SELECT_ALL` 不会选择它们，因此它们会在文档中出现两次。

如果要将一个字符串替换为另一个字符串，使用函数 [`Editor_FindReplace`](../macro/editor_findreplace) 更简单，也更快。请只在搜索无法完成更改时才使用整个文本。对于 1 GB 的文件，这样的副本需要超过 2 GB 的内存，因此如果文件可能很大，请按[行](lines)处理。

## 文本中的换行符

`Editor_GetTextW` 和 `Editor_GetSelTextW` 会按文档中的原样返回换行符：CR+LF、仅 LF 或仅 CR。插入文本时，如果最后一个参数为 `true`，文本中的换行符会转换为文档的换行符。如果没有该参数，则按原样插入。

## 另请参阅

- [处理行 (教程)](lines)
- [查找和替换 (教程)](search)
- [Editor\_GetSelTextW](../macro/editor_getseltextw)
- [撤消和大量更改 (教程)](undo)
- [实用的辅助函数 (教程)](helpers)
- [剪贴板和剪贴板历史记录 (教程)](clipboard)
- [实用的小插件 (教程)](recipes)
