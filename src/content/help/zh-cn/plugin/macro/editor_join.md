# Editor\_Join

按指定键列，用一个与 JOIN 操作类似的方法合并两个 CSV 文档，并创建一个新文档。你可以用该内联函数或直接发送 [EE\_JOIN](../message/ee_join) 消息。

```cpp
int Editor_Join( HWND hwnd, UINT nFlags, LPCWSTR pszDocument1, LPCWSTR pszColumn1, LPCWSTR pszDocument2, LPCWSTR pszColumn2, LPCWSTR pszSelect, LPCWSTR pszSeparator, int nLimit, int* piDocument3 );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`nFlags`

你能指定下列值的一个组合。

| 值 | 含义 |
| --- | --- |
| JOIN\_FLAG\_UNIQUE\_KEY\_1 | 在第一个文档中的指定列包含一个唯一键。 |
| JOIN\_FLAG\_UNIQUE\_KEY\_2 | 在第二个文档中的指定列包含一个唯一键。 |
| JOIN\_FLAG\_INCLUDE\_ALL\_1 | 第一个文档中的所有行都会被包括在输出中。如果第一个文档中的行没有匹配的结果，输出文档将包含空的单元格。 |
| JOIN\_FLAG\_INCLUDE\_ALL\_2 | 第二个文档中的所有行都会被包括在输出中。如果第二个文档中的行没有匹配的结果，输出文档将包含空的单元格。 |
| JOIN\_FLAG\_MATCH\_CASE | 匹配大小写。 |
| JOIN\_FLAG\_SIMPLE\_JOIN | 合并两个文档而不比较键。如果指定了此标志，则会忽略 `pszColumn1` 和 `pszColumn2` 参数。 |
| JOIN\_FLAG\_IGNORE\_HEADINGS\_1 | 忽略第一个文档中的标题，以便将第一个文档中的标题保留在合并的文档中。 |
| JOIN\_FLAG\_IGNORE\_HEADINGS\_2 | 忽略第二个文档中的标题。 |
| JOIN\_FLAG\_CONTAIN | Key1 包含 Key2。支持 Version 20.0 或之后的版本。 |
| JOIN\_FLAG\_START\_WITH | Key1 以 Key2 开始。支持 Version 20.0 或之后的版本。 |
| JOIN\_FLAG\_END\_WITH | Key1 以 Key2 结尾。支持 Version 20.0 或之后的版本。 |
| JOIN\_FLAG\_MATCH\_SPLIT\_BOTH | 两个拆分的字符串都匹配。支持 Version 20.0 或之后的版本。 |
| JOIN\_FLAG\_MATCH\_SPLIT\_ONE | Key1 匹配拆分的 Key2。支持 Version 20.0 或之后的版本。 |
| JOIN\_FLAG\_FUZZY | 使用模糊匹配。 此标志不能与 JOIN\_FLAG\_END\_WITH、JOIN\_FLAG\_MATCH\_SPLIT\_BOTH 或 JOIN\_FLAG\_MATCH\_SPLIT\_ONE 结合使用。此标志会使过程变慢。支持 Version 22.0 或之后的版本。 |
| JOIN\_FLAG\_SWAP | Key1 和 Key2 互换，如果还指定了 JOIN\_FLAG\_CONTAIN，JOIN\_FLAG\_START\_WITH，JOIN\_FLAG\_END\_WITH，或 JOIN\_FLAG\_MATCH\_SPLIT\_ONE。此时，以 \_1 结尾的标志适用于第二个文档，以 \_2 结尾的标志适用于第一个文档。支持 Version 20.0 或之后的版本。 |

JOIN\_FLAG\_SIMPLE\_JOIN、JOIN\_FLAG\_CONTAIN、JOIN\_FLAG\_START\_WITH、JOIN\_FLAG\_END\_WITH、JOIN\_FLAG\_MATCH\_SPLIT\_BOTH 和 JOIN\_FLAG\_MATCH\_SPLIT\_ONE 不能相互组合。如果没有指定其中任何一个，则整个键必须匹配。

`pszDocument1`

指定用于标识第一个文档的字符串。该值可以是文件名，带完整路径的文件名或一个冒号 (:) 后跟当前组中的文档索引（从 1 开始）。例如，"filename.csv"，"C:\\data\\filename.csv"，或 ":2"。如果为空字符串，则使用活动文档。

`pszColumn1`

指定字符串来识别第一个文档的键列。这个值可以是指定列的第一行或一个冒号 (:) 后跟指定列的索引号（从 1 开始）。例如，"first\_name" 或 ":5"。

`pszDocument2`

指定字符串来识别第二个文档。这个值的格式与 pszDocument1 格式相同。

`pszColumn2`

指定字符串来识别第二个文档的键列。这个值的格式与 pszColumn1 格式相同。

`pszSelect`

指定字符串来选择要包括在输出文档中的列。例如，"file1.csv>column1,file2.csv>column2"。使用 '+' 代替 ',' 可以与前一列连接，使用 '\|' 可以采用第一个非空值。也可以用冒号 (:) 后跟列的索引（从 1 开始）来指定列，或者指定列的范围，例如 ":1>:2" 或 "file1.csv>1-3"。如果为空字符串，则包括两个文档的所有列。不能指定 NULL。

`pszSeparator`

指定一个字符串作为拆分单元格时的分隔符。除非指定了 JOIN\_FLAG\_MATCH\_SPLIT\_BOTH 或 JOIN\_FLAG\_MATCH\_SPLIT\_ONE，否则忽略此参数。

`nLimit`

指定每个单元格的最大拆分数。如果指定 0，则不限制拆分数。除非指定了 JOIN\_FLAG\_MATCH\_SPLIT\_BOTH 或 JOIN\_FLAG\_MATCH\_SPLIT\_ONE，否则忽略此参数。

`piDocument3`

函数返回时，这个字段会包含输出文档的索引（从零开始）。如果这个值为 NULL，这个字段会被忽略。

## 返回值

返回值是新文档的行数。如果发生错误，返回值为负数。如果发生错误，返回值是下列值之一:

| 值 | 含义 |
| --- | --- |
| E\_DOCUMENT\_1\_NOT\_FOUND | 无法找到第一个文档。 |
| E\_DOCUMENT\_2\_NOT\_FOUND | 无法找到第二个文档。 |
| E\_COLUMN\_1\_NOT\_FOUND | 无法找到第一列。 |
| E\_COLUMN\_2\_NOT\_FOUND | 无法找到第二列。 |
| E\_SELECT\_SYNTAX | Select 字符串中有语法错误。 |
| E\_SELECT\_DOCUMENT\_NOT\_FOUND | 找不到 Select 字符串中指定的文档。 |
| E\_SELECT\_COLUMN\_NOT\_FOUND | 找不到 Select 字符串中指定的列。 |
| E\_DIFFERENT\_CSV\_MODE | 不同的 CSV 模式。 |
| E\_NOT\_MDI | 必须启用标签页。 |
| E\_FILTER\_NOT\_SUPPORTED | 其中一个文档正在应用筛选器。 |
| E\_INVALIDARG | 标志的组合无效。 |
| E\_WRITE\_TEMP\_FILE | 临时文件写入错误。 |
| E\_ABORT | 被用户中止。 |
| E\_FAIL | 未指定的错误。 |

## 示例

下面的示例按第一列联接窗口中的前两个文档。必须启用标签页。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	int iDocument3 = 0;
	const int nLines = Editor_Join( hwndView, DEF_JOIN_FLAG | JOIN_FLAG_INCLUDE_ALL_1, L":1", L":1", L":2", L":1", L":1>:1,:1>:2,:2>:2", L"", 0, &iDocument3 );
	WCHAR sz[80];
	swprintf_s( sz, L"Result: %d", nLines );
	Editor_SetStatusW( hwndView, sz );
}
```

此代码用于替换[你的第一个插件 (教程)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函数。

## 支持版本

支持 EmEditor 14.8 或之后的版本。
