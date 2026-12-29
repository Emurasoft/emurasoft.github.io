# Editor\_GetFilter

检索当前文档的筛选字符串及设定。你能用该内联函数或明确地发送
[EE\_GET\_FILTER](../message/ee_get_filter) 消息。

```cpp
int Editor_GetFilter( HWND hwnd, int iFilter, LPWSTR pszFilter, UINT cchFilter, int* piColumn, DWORD64* pnFlags, INT_PTR* pxBegin, INT_PTR* pxEnd );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`iFilter`

指定要检索的筛选级别的从零开始的索引。如果指定 -1，函数返回筛选器的数目，并且不使用其他参数。如果指定 0 或更大的值，其他参数的指针都不能为 NULL。

`pszFilter`

指定一个缓冲区来检索筛选字符串。

`cchFilter`

用字符数指定检索筛选字符串的缓冲区的大小。缓冲区必须足够容纳整个字符串和终止空字符。字符串不会被截断。

`piColumn`

指定指针指向整数来检索应用筛选器的文本的列索引（从零开始）。如果筛选器搜索整行，那么这个索引值是 -1；如果用 `pxBegin` 和 `pxEnd` 指定了范围，那么这个索引值是 -2。

`pnFlags`

指定指针指向 64-bit 的整数来检索标志。检索的标志会是下列值的组合。也可能设置了其他位。要检查某个值，请使用 & 运算符。

| 值 | 含义 |
| --- | --- |
| FLAG\_FIND\_BOOKMARKED\_ONLY | 仅匹配书签行。此标志不能与 FLAG\_FIND\_UNBOOKMARKED\_ONLY 合用。 |
| FLAG\_FIND\_CASE | 大小写需符合。 |
| FLAG\_FIND\_CR\_LF | 匹配换行符为“CR + LF”的行。此标志必须与 FLAG\_FIND\_MATCH\_NL 结合使用。 |
| FLAG\_FIND\_CR\_ONLY | 匹配换行符为“仅 CR”的行。此标志必须与 FLAG\_FIND\_MATCH\_NL 结合使用。 |
| FLAG\_FIND\_ESCAPE | 使用转义序列。 |
| FLAG\_FIND\_FUZZY | 使用模糊匹配。支持 Version 22.0 或之后的版本。 |
| FLAG\_FIND\_LOGICAL\_OR | 在多级筛选的情况下，指定与上一级别进行逻辑或运算 (logical OR)。 |
| FLAG\_FIND\_LF\_ONLY | 匹配换行符为“仅 LF”的行。此标志必须与 FLAG\_FIND\_MATCH\_NL 结合使用。 |
| FLAG\_FIND\_LINK\_FILE | 指定 `pszFilter` 是链接文件的文件路径，该链接文件包含多个由换行符分隔的搜索字符串。如果一行中包含制表符，则搜索字符串是第一个不包含制表符的字符串。 `pszFilter` 可以是相对于 EmEditor 安装路径的相对路径。它可以包含环境变量，例如 %USERPROFILE%。支持 Version 21.6 或之后的版本。 |
| FLAG\_FIND\_MATCH\_NL | 匹配指定的换行符。此标志应与 FLAG\_FIND\_CR\_ONLY，FLAG\_FIND\_CR\_LF，FLAG\_FIND\_LF\_ONLY，和/或 FLAG\_FIND\_NL\_OTHERS 结合使用。 |
| FLAG\_FIND\_NEGATIVE | 排除与指定字符串匹配的行。 |
| FLAG\_FIND\_NL\_OTHERS | 匹配没有换行符的行。这些行包括文件的最后一行以及非常长的行，例如继续到下一行而没有换行符的行。此标志必须与 FLAG\_FIND\_MATCH\_NL 结合使用。 |
| FLAG\_FIND\_NUMBER\_RANGE | 匹配数字范围。此标志不能与 FLAG\_FIND\_ESCAPE 或 FLAG\_FIND\_REG\_EXP 合用。 |
| FLAG\_FIND\_ONLY\_WORD | 整个单词需匹配。 |
| FLAG\_FIND\_REG\_EXP | 使用一个正则表达式。 |
| FLAG\_FIND\_UNBOOKMARKED\_ONLY | 仅匹配不是书签行的行。此标志不能与 FLAG\_FIND\_BOOKMARKED\_ONLY 合用。 |
| FLAG\_FIND\_WHOLE\_STRING | 匹配整个字符串。 |
| FLAG\_FILTER\_BEGIN | 指定一个开始筛选。此标志不能与 FLAG\_FILTER\_END 合用。支持 Version 20.1 或之后的版本。 |
| FLAG\_FILTER\_END | 指定一个结束筛选。此标志不能与 FLAG\_FILTER\_BEGIN 合用。支持 Version 20.1 或之后的版本。 |

`pxBegin`

指定指针指向整数来检索要在每行中搜索的文本的第一个字符的索引（从零开始，用逻辑字符数）。如果搜索的是行尾的若干个字符，这个值是 -1，字符数用 `pxEnd` 检索。

`pxEnd`

指定指针指向整数来检索要在每行中搜索的文本之后的那个字符的索引（从零开始，用逻辑字符数）。如果搜索该行所有剩余的文本，这个值是 -1。

## 返回值

如果 iFilter 是 0 或更大的数字并且消息成功，返回值为 TRUE。如果 iFilter 是 -1，返回值是筛选器的数目。这个数目包括未应用的筛选器，例如中止筛选后其字符串仍保留在筛选工具栏中的筛选器。如果尚未创建筛选工具栏，返回值是 0。

## 示例

下面的示例显示当前筛选的字符串。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	std::wstring str = L"Filter:\n";
	const int nFilters = Editor_GetFilter( hwndView, -1, NULL, 0, NULL, NULL, NULL, NULL );
	for( int i = 0; i < nFilters; i++ ){
		WCHAR sz[1024] = { 0 };
		int iColumn = -1;
		DWORD64 nFlags = 0;
		INT_PTR xBegin = 0, xEnd = 0;
		Editor_GetFilter( hwndView, i, sz, _countof( sz ), &iColumn, &nFlags, &xBegin, &xEnd );
		str += sz;
		str += L"\n";
	}
	MessageBoxW( hwndView, str.c_str(), L"My Plug-in", MB_OK );
}
```

此代码用于替换[你的第一个插件 (教程)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函数。

## 支持版本

支持 EmEditor Professional Version 16.0 或之后的版本。
