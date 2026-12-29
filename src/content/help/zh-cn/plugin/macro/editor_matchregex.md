# Editor\_MatchRegex

判断一个字符串是否与一个指定的正则表达式相匹配。你能直接用该内联函数或明确地发送 [EE\_MATCH\_REGEX](../message/ee_match_regex) 消息。

```cpp
int Editor_MatchRegex( HWND hwnd, MATCH_REGEX_INFO_EX* pMatchRegexInfo );
int Editor_MatchRegex( HWND hwnd, MATCH_REGEX_INFO* pMatchRegexInfo );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`pMatchRegexInfo`

指针指向 [MATCH\_REGEX\_INFO\_EX 结构](../structure/match_regex_info_ex) 或 [MATCH\_REGEX\_INFO 结构](../structure/match_regex_info)。

## 返回值

如果整个字符串与指定的正则表达式相匹配，返回值是 TRUE。如果只有字符串的一部分匹配，或者字符串不匹配，返回值是 FALSE。如果正则表达式有语法错误或存在另一个严重错误，返回值是负数。

## 示例

下面的示例检查当前行是否为日期，例如 `2026-12-28`。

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

此代码用于替换[你的第一个插件 (教程)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函数。

## 支持版本

支持 EmEditor 6.00 或之后的版本。
