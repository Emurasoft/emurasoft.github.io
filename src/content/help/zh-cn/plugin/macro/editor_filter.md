# Editor\_Filter

用指定的字符串以及设定来筛选文档。你能用这个内联函数或明确地发送 [EE\_FILTER](../message/ee_filter) 消息。

```cpp
int Editor_Filter( HWND hwnd, LPCWSTR szFilter, int iColumn, UINT64 nFlags,
INT_PTR xBegin, INT_PTR xEnd, int nVisibleLinesAbove = -1, int nVisibleLinesBelow = -1 );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`szFilter`

指定一个要搜索的字符串。

`iColumn`

指定你想要搜索的文本的列索引（从零开始）。如果你想要搜索整行，请指定 -1。如果你要用 `xBegin` 和 `xEnd` 以字符为单位指定文本的开始和结束位置，请指定 -2。

`nFlags`

你能指定一个下列值的组合。

| 值 | 含义 |
| --- | --- |
| FLAG\_FIND\_BOOKMARKED\_ONLY | 仅匹配书签行。此标志不能与 FLAG\_FIND\_UNBOOKMARKED\_ONLY 合用。 |
| FLAG\_FIND\_CASE | 大小写需符合。 |
| FLAG\_FIND\_CONTINUE | 指定下次调用的 EE\_FILTER 消息不清除筛选。此筛选在调用这个消息后不会马上应用。当你想要进行多个级别的筛选时，可以使用这个标志。它与 FLAG\_FIND\_KEEP\_PREVIOUS 标志类似，但由于实际的筛选不会在每次调用消息时被应用，在有多个筛选级别时，这个方法更快。 |
| FLAG\_FIND\_CR\_LF | 匹配换行符为 CR 和 LF 的行。此标志必须与 FLAG\_FIND\_MATCH\_NL 合用。 |
| FLAG\_FIND\_CR\_ONLY | 匹配换行符为仅 CR 的行。此标志必须与 FLAG\_FIND\_MATCH\_NL 合用。 |
| FLAG\_FIND\_ESCAPE | 使用转义序列。 |
| FLAG\_FIND\_FUZZY | 使用模糊匹配。支持 Version 22.0 或之后的版本。 |
| FLAG\_FIND\_KEEP\_PREVIOUS | 指定 EE\_FILTER 消息不会在应用新筛选前清除已存在的筛选。你可以在你要进行多个级别的筛选时，使用这个标志。 |
| FLAG\_FIND\_LOGICAL\_OR | 在多级筛选的情况下，指定与上一级别进行逻辑或运算 (logical OR)。支持 Version 15.0 或之后的版本。 |
| FLAG\_FIND\_LF\_ONLY | 匹配换行符为仅 LF 的行。此标志必须与 FLAG\_FIND\_MATCH\_NL 合用。 |
| FLAG\_FIND\_LINK\_FILE | 指定 `szFilter` 是链接文件的文件路径，该链接文件包含多个由换行符分隔的搜索字符串。如果一行中包含制表符，则搜索字符串是第一个不包含制表符的字符串。 `szFilter` 可以是相对于 EmEditor 安装路径的相对路径。它可以包含环境变量，例如 %USERPROFILE%。支持 Version 21.6 或之后的版本。 |
| FLAG\_FIND\_MATCH\_NL | 匹配指定的换行符。此标志应与 FLAG\_FIND\_CR\_LF，FLAG\_FIND\_CR\_ONLY，FLAG\_FIND\_LF\_ONLY，和/或 FLAG\_FIND\_NL\_OTHERS 合用。 |
| FLAG\_FIND\_NEGATIVE | 排除与指定字符串匹配的行。 |
| FLAG\_FIND\_NL\_OTHERS | 匹配没有换行符的行。这些行包括文件的最后一行以及非常长的、没有换行符而继续到下一行的行。此标志必须与 FLAG\_FIND\_MATCH\_NL 合用。 |
| FLAG\_FIND\_NUMBER\_RANGE | 匹配数字范围。此标志不能与 FLAG\_FIND\_ESCAPE 或 FLAG\_FIND\_REG\_EXP 合用。 |
| FLAG\_FIND\_ONLY\_WORD | 整个单词需匹配。 |
| FLAG\_FIND\_REG\_EXP | 使用一个正则表达式。 |
| FLAG\_FIND\_REMOVE\_LAST | 删除前一次添加的筛选级别。支持 Version 14.8 或之后的版本。 |
| FLAG\_FIND\_UNBOOKMARKED\_ONLY | 仅匹配未标记书签的行。此标志不能与 FLAG\_FIND\_BOOKMARKED\_ONLY 合用。 |
| FLAG\_FIND\_WHOLE\_STRING | 匹配整个字符串。 |
| FLAG\_FILTER\_BEGIN | 指定一个开始筛选。此标志不能与 FLAG\_FILTER\_END 合用。支持 Version 20.1 或之后的版本。 |
| FLAG\_FILTER\_END | 指定一个结束筛选。此标志不能与 FLAG\_FILTER\_BEGIN 合用。支持 Version 20.1 或之后的版本。 |

`xBegin`

指定你想要在每行中搜索的文本的第一个字符的索引（从零开始，用逻辑字符数）；如果要搜索行尾的若干个字符，请指定 -1，并用 `xEnd` 指定字符数。要使此参数有效，`iColumn` 值必须是 -2。

`xEnd`

指定你想要在每行中搜索的文本之后的那个字符的索引（从零开始，用逻辑字符数）；如果要搜索该行所有剩下的文本，请指定 -1。要使此参数有效，`iColumn` 值必须是 -2。

`nVisibleLinesAbove`

指定在每个匹配行上方显示的行数，范围为 0 到 20。如果指定 -1 或省略此参数，则不更改当前设置。

`nVisibleLinesBelow`

指定在每个匹配行下方显示的行数，范围为 0 到 20。如果指定 -1 或省略此参数，则不更改当前设置。

## 返回值

返回值是与筛选器相匹配的行数。如果没有剩余的筛选器，例如指定字符串是一个空字符串，并且 FLAG\_FIND\_BOOKMARKED\_ONLY、FLAG\_FIND\_UNBOOKMARKED\_ONLY、FLAG\_FIND\_MATCH\_NL 和 FLAG\_FIND\_WHOLE\_STRING 都没有指定，那么返回值是 -1。如果发生错误，例如正则表达式有语法错误，返回值也是 -1。如果指定的是 FLAG\_FIND\_CONTINUE，那返回值是 0。

## 示例

下面的示例只显示包含 `error` 的行，并在再次运行插件时显示所有行。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const int nFilters = Editor_GetFilter( hwndView, -1, NULL, 0, NULL, NULL, NULL, NULL );
	if( nFilters > 0 ){
		Editor_Filter( hwndView, L"", -1, 0, 0, 0 );   // 清除筛选
		return;
	}
	const int nLines = Editor_Filter( hwndView, L"error", -1, 0, 0, 0 );
	WCHAR sz[80];
	swprintf_s( sz, L"%d lines", nLines );
	Editor_SetStatusW( hwndView, sz );
}
```

此代码用于替换[你的第一个插件 (教程)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函数。

## 支持版本

支持 EmEditor Professional 14.7 或之后的版本。
