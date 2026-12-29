# Editor\_FindRegex

用正则表达式搜索一个字符串。你能直接用该内联函数或明确地发送 [EE\_FIND\_REGEX](../message/ee_find_regex) 消息。

```cpp
BOOL Editor_FindRegex( HWND hwnd, FIND_REGEX_INFO_EX* pFindRegexInfo );
BOOL Editor_FindRegex( HWND hwnd, FIND_REGEX_INFO* pFindRegexInfo );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`pFindRegexInfo`

指针指向 [FIND\_REGEX\_INFO\_EX 结构](../structure/find_regex_info_ex) 或 [FIND\_REGEX\_INFO 结构](../structure/find_regex_info)。

## 返回值

如果一个匹配指定正则表达式的字符串被找到了，返回值是 TRUE。如果指定的正则表达式没有被找到，返回值是 FALSE。如果正则表达式存在语法错误或其他严重错误，返回值是负数。

## 示例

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
		if( Editor_FindRegex( hwndView, &fri ) <= 0 )  break;   // 未找到，或出错
		str.append( pszStart, pszEnd );
		str += L"\n";
	} while( pszNext != NULL && *pszNext );
	MessageBoxW( hwndView, str.c_str(), L"My Plug-in", MB_OK );
}
```

此代码用于替换[你的第一个插件 (教程)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函数。

## 支持版本

支持 EmEditor 6.00 或之后的版本。
