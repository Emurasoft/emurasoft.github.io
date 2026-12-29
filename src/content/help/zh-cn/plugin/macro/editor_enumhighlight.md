# Editor\_EnumHighlight

列举高亮的字符串。你能直接用该内联函数或明确地发送 [EE\_ENUM\_HIGHLIGHT](../message/ee_enum_highlight) 消息。

```cpp
size_t Editor_EnumHighlight( HWND hwnd, LPWSTR pBuf, size_t cchBuf );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`cchBuf`

用字符数指定缓冲区大小。要注意的是两个空字符会被添加到高亮字符串列表末尾。如果指定的数值为 0，该消息会返回检索高亮字符串列表所需的大小。

`pBuf`

指定指针指向缓冲区来检索高亮字符串列表。在这个缓冲区内，由一个空字符分隔的可用的高亮字符串列表会被检索。两个空字符会被添加到高亮字符串列表末尾。如果 `cchBuf` 为 0，`pBuf` 可以是 NULL。

每个字符串的第一个字符表示颜色和下列值的组合。

| 值 | 含义 |
| --- | --- |
| 从 0 到 9 | 颜色。用 HIGHLIGHT\_COLOR\_MASK 作为掩码。 |
| HIGHLIGHT\_WORD | 全词匹配时高亮 |
| HIGHLIGHT\_RIGHT\_SIDE | 高亮到选定单词右侧。 |
| HIGHLIGHT\_INSIDE\_TAG | 仅在标签内。 |
| HIGHLIGHT\_REG\_EXP | 正则表达式。 |
| HIGHLIGHT\_CASE | 匹配大小写。 |
| HIGHLIGHT\_RIGHT\_ALL | 高亮单词与其右侧区域。 |

该字符可能为 0，因此空字符串不一定是列表的末尾。请读取到返回的大小为止。

## 返回值

返回值是检索高亮字符串列表的必需大小。

## 示例

下面的示例将配置中高亮显示的字符串写入输出栏。每个字符串的第一个字符包含颜色和选项。该字符可能为 0，因此循环在缓冲区的末尾结束，而不是在空字符串处结束。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const size_t cch = Editor_EnumHighlight( hwndView, NULL, 0 );
	if( cch <= 1 )  return;   // 没有高亮显示的字符串
	std::vector<WCHAR> buf( cch );
	Editor_EnumHighlight( hwndView, buf.data(), (UINT)cch );

	std::wstring str;
	LPCWSTR p = buf.data();
	LPCWSTR pEnd = p + cch - 1;
	while( p < pEnd ){
		WCHAR szColor[20];
		swprintf_s( szColor, L"Color %d: ", ( *p++ & HIGHLIGHT_COLOR_MASK ) + 1 );
		str += szColor;
		str += p;
		str += L"\r\n";
		p += wcslen( p ) + 1;
	}
	Editor_OutputString( hwndView, str.c_str(), FLAG_OPEN_OUTPUT | FLAG_CLEAR_OUTPUT );
}
```

此代码用于替换[你的第一个插件 (教程)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函数。

## 支持版本

支持 EmEditor 7.00 或之后的版本。
