# Editor\_BatchFindReplace

搜索或替换多个字符串。你能直接用该内联函数或明确地发送 [EE\_FIND\_REPLACE](../message/ee_find_replace) 消息。

```cpp
HRESULT Editor_BatchFindReplace( HWND hwnd, FIND_REPLACE_INFO* pBatchArray, UINT nBatchCount, UINT64 nBatchFlags, UINT64* pnTotalCount );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`pBatchArray`

指针指向 [FIND\_REPLACE\_INFO 结构](../structure/find_replace_info)。如果第一个结构的 `pszReplace` 为 NULL，则只搜索字符串。否则，会替换字符串，并且必须在 `nBatchFlags` 中指定 FLAG\_REPLACE\_ALL。如果其他结构的 `pszReplace` 为 NULL，则该字符串会被替换为空字符串。任何结构的 `pszFind` 都不能为 NULL。

`nBatchCount`

指定在 `pBatchArray` 参数中指定的 FIND\_REPLACE\_INFO 结构的数量。

`nBatchFlags`

\[in\] 指定一个下列值的组合。

| 值 | 含义 |
| --- | --- |
| FLAG\_FIND\_AROUND | 移动到文本的开始/结束处。 |
| FLAG\_FIND\_BOL | 正则表达式 ‘^’ 可匹配选区的开头。 |
| FLAG\_FIND\_BOOKMARK | 在有匹配的字符串的行上设置书签。 |
| FLAG\_FIND\_COUNT | 计算匹配字符串的出现次数。 |
| FLAG\_FIND\_COUNT\_FREQUENCY | 根据提取结果创建一个常用字符串表。必须与 FLAG\_FIND\_EXTRACT 合用，并且还必须与 FLAG\_FIND\_LINE\_ONLY 或 FLAG\_FIND\_MATCHED\_ONLY 合用。必须启用窗口标签页。 |
| FLAG\_FIND\_EMBEDDED\_NL | 在 CSV 文档中只匹配嵌入式换行，不匹配其他换行。 |
| FLAG\_FIND\_EOL | 正则表达式 ‘$’ 可匹配选区的末尾。 |
| FLAG\_FIND\_EXTRACT | 把匹配的行提取到一个新文档中。 |
| FLAG\_FIND\_FILENAMES\_ONLY | 仅提取文件名。必须与 FLAG\_FIND\_EXTRACT 合用。不能与 FLAG\_FIND\_LINE\_ONLY 或 FLAG\_FIND\_MATCHED\_ONLY 合用。 |
| FLAG\_FIND\_LINE\_ONLY | 仅提取包含搜索字符串的整行。该值与 FLAG\_FIND\_OUTPUT\_DISPLAY 相同。必须与 FLAG\_FIND\_EXTRACT 合用。 |
| FLAG\_FIND\_MATCHED\_ONLY | 仅提取匹配的字符串。必须与 FLAG\_FIND\_EXTRACT 合用。 |
| FLAG\_FIND\_FUZZY | 使用模糊匹配。支持 Version 22.0 或之后的版本。 |
| FLAG\_FIND\_LOOKAROUND | 只在选区内进行正则表达式搜索时用前后断言。 |
| FLAG\_FIND\_MULTI | 执行 **多项查找/替换全部**。如果未指定，则执行 **批处理查找/替换全部**。支持 Version 21.7 或之后的版本。 |
| FLAG\_FIND\_NEXT | 从光标处往下搜索字符串。如果没有设置该标志，则往上搜索字符串。 |
| FLAG\_FIND\_NO\_PROMPT | 即使未找到任何字符串，也禁止显示对话框。 |
| FLAG\_FIND\_OPEN\_DOC | 在同一个框架窗口中搜索所有打开的文档。 |
| FLAG\_FIND\_OUTPUT | 在输出栏中以列表形式显示提取结果。 必须与 FLAG\_FIND\_EXTRACT 结合使用。 |
| FLAG\_FIND\_REGEX\_BOOST | 把 Boost.Regex 作为正则表达式引擎。 |
| FLAG\_FIND\_REGEX\_ONIGMO | 把 Onigmo 作为正则表达式引擎，Ruby 语法。 |
| FLAG\_FIND\_REGEX\_ONIGMO\_PERL | 使用 Onigmo 作为正则表达式引擎，Perl 语法。支持 Version 24.4 或之后的版本。 |
| FLAG\_FIND\_SEPARATE\_CRLF | 区分 CR 和 LF 。 |
| FLAG\_FIND\_SEL\_ONLY | 仅在选区内搜索。 |
| FLAG\_FIND\_SELECT\_ALL | 选择所有匹配的字符串。 |
| FLAG\_REPLACE\_ALL | 替换所有匹配结果。 |
| FLAG\_REPLACE\_SEL\_ONLY | 当与 FLAG\_REPLACE\_ALL 一起指定时，仅替换选区中的内容。 |

`pnTotalCount`

\[out\] 指定一个指向变量的指针，当 nBatchFlags 包含 FLAG\_FIND\_COUNT、FLAG\_FIND\_BOOKMARK、FLAG\_FIND\_SELECT\_ALL、FLAG\_FIND\_EXTRACT 或 FLAG\_REPLACE\_ALL 时，该变量将接收出现的次数。此参数可以为 NULL。如果函数失败，不会更改该变量。

## 返回值

如果找到搜索字符串，返回 S\_OK。如果找不到则返回 S\_FALSE。但是，如果指定了 FLAG\_REPLACE\_ALL、FLAG\_FIND\_COUNT、FLAG\_FIND\_SELECT\_ALL、FLAG\_FIND\_BOOKMARK 或 FLAG\_FIND\_EXTRACT，即使找不到字符串也会返回 S\_OK。此时请检查匹配数。如果发生错误，返回值是负数。如果一个用户取消搜索，负数值包含 E\_ABORT，如果发生严重错误，返回 E\_FAIL。如果结构的 `cbSize` 成员无效，或者指定了批量替换而没有指定 FLAG\_REPLACE\_ALL，也会返回 E\_FAIL。如果指定的标志不能一起使用，则返回 E\_INVALIDARG。如果指定了 FLAG\_FIND\_SELECT\_ALL 但禁用了多重选区，也会返回 E\_INVALIDARG。如果指定了 FLAG\_FIND\_SEL\_ONLY 但没有选择任何内容，返回 E\_NO\_SELECTION。在快速查看模式下，如果指定了用来替换的字符串，除非启用了编辑，否则返回值为 E\_NOTIMPL。如果指定了 FLAG\_FIND\_INSERT\_COLUMN、FLAG\_FIND\_NUMBER\_RANGE、FLAG\_FIND\_FUZZY 或 FLAG\_FIND\_LINK\_FILE，也会返回 E\_NOTIMPL。

## 示例

下面的示例一次替换三个单词。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	LPCWSTR aPairs[][2] = {
		{ L"colour", L"color" },
		{ L"centre", L"center" },
		{ L"grey", L"gray" },
	};
	FIND_REPLACE_INFO aInfo[_countof( aPairs )] = { 0 };
	for( int i = 0; i < _countof( aPairs ); i++ ){
		aInfo[i].cbSize = sizeof( FIND_REPLACE_INFO );
		aInfo[i].nFlags = FLAG_FIND_CASE | FLAG_FIND_ONLY_WORD;
		aInfo[i].pszFind = aPairs[i][0];
		aInfo[i].pszReplace = aPairs[i][1];
	}
	UINT64 nCount = 0;
	Editor_BatchFindReplace( hwndView, aInfo, _countof( aInfo ), FLAG_REPLACE_ALL | FLAG_FIND_NO_PROMPT, &nCount );

	WCHAR sz[80];
	swprintf_s( sz, L"%llu words were replaced.", nCount );
	Editor_SetStatusW( hwndView, sz );
}
```

此代码用于替换[你的第一个插件 (教程)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函数。

## 支持版本

支持 Version 19.9 或之后的版本。
