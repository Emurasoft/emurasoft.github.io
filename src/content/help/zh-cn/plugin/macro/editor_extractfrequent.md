# Editor\_ExtractFrequent

将常用字符串提取到新文档中。你能直接用该内联函数或明确地发送 [EE\_EXTRACT\_FREQUENT](../message/ee_extract_frequent) 消息。

```cpp
LRESULT Editor_ExtractFrequent( HWND hwnd, UINT nType, UINT nNumOfLines, UINT iCsvFormat, UINT64 nFlags, LPCWSTR pszIgnore );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`nType`

指定下列值之一。

| 值 | 含义 |
| --- | --- |
| FREQ\_TYPE\_LINES | 创建一个常用行列表。 |
| FREQ\_TYPE\_WORDS | 创建一个常用词列表。单词是由非字母数字字符包围的字符串，可以通过在 **自定义** 对话框中的 [**编辑** 页面](../../dlg/customize/edit/index) 上的 **将下列字符识别为字母数字** 文本框来自定义。 |
| FREQ\_TYPE\_CELLS | 创建一个常用单元格列表。 |
| FREQ\_TYPE\_IPV4 | 创建一个常用 IPv4 地址列表。 |
| FREQ\_TYPE\_IPV6 | 创建一个常用 IPv6 地址列表。 |
| FREQ\_TYPE\_URI | 创建一个常用 URI 的列表。支持 Version 24.0 或之后的版本。 |
| FREQ\_TYPE\_EMAIL | 创建一个常用电子邮件地址列表。支持 Version 24.0 或之后的版本。 |

`nNumOfLines`

指定要提取的最大字符串数。实际输出可能会超过此数字，以便包括所有同一频率检测到的多个字符串。如果为 0，则使用上次在 **提取常用字符串** 对话框中指定的数量。

`iCsvFormat`

指定用于显示的 CSV 格式的索引（从 1 开始）。如果为 0，则使用上次在 **提取常用字符串** 对话框中选择的格式。

`nFlags`

指定以下值的组合。

| 值 | 含义 |
| --- | --- |
| FLAG\_FIND\_CASE | 大小写需符合。 |
| FLAG\_FIND\_OPEN\_DOC | 在同一个框架窗口中，搜索所有打开的文档。 |
| FLAG\_FIND\_SEL\_ONLY | 仅在选区内搜索。如果与 FLAG\_FIND\_OPEN\_DOC 组合，则会被忽略。 |

`pszIgnore`

指定在计算常用字符串时要忽略的字符串。多个字符串必须用换行符 (\\n) 分隔。此值可以为 NULL。

## 返回值

如果发生错误，则返回值为负。

必须启用窗口标签页。否则，函数会失败。

## 示例

下面的示例在新文档中列出出现次数最多的 10 个单词。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_ExtractFrequent( hwndView, FREQ_TYPE_WORDS, 10, 0, 0, L"" );
}
```

此代码用于替换[你的第一个插件 (教程)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函数。

## 支持版本

支持 EmEditor Professional 21.9 或之后的版本。
