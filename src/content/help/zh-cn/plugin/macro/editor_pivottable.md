# Editor\_PivotTable

在 CSV 文档中创建数据透视表。你能直接用该内联函数或明确地发送 [EE\_PIVOT\_TABLE](../message/ee_pivot_table) 消息。

数据透视表会替换文档的文本。标题行数取自文档当前的标题设置。如果标题已关闭，则第一行作为数据使用。如果正在应用筛选器，返回值为 E\_FAIL。

```cpp
HRESULT Editor_PivotTable( HWND hwnd, int iRow, int iColumn, int iValue, UINT nFlags, UINT nSortRow, UINT nSortColumn, LPCWSTR pszLocale, LPCWSTR pszTotalRowLabel, LPCWSTR pszTotalColLabel, int nDecimalPlaces );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`iRow`

指定 CSV 文档的列的索引，用于扩展到新数据透视表中的行。第一列为 0。

`iColumn`

指定 CSV 文档的列的索引，用于扩展到新数据透视表中的列。第一列为 0。如果为 -1，数据透视表只有一列值。

`iValue`

指定 CSV 文档的列的索引，用于扩展到新数据透视表中的值。第一列为 0。如果为 -1，则使用 `iColumn` 指定的列。`iColumn` 和 `iValue` 不能同时为 -1。

`nFlags`

指定 PIVOT\_TYPE\_\* 值之一，可以与 PIVOT\_FLAG\_\* 值组合。

| 值 | 含义 |
| --- | --- |
| PIVOT\_TYPE\_COUNT | 值的数量。 |
| PIVOT\_TYPE\_SUM | 值的总和。 |
| PIVOT\_TYPE\_AVERAGE | 值的平均值。 |
| PIVOT\_TYPE\_MAX | 最大的值。 |
| PIVOT\_TYPE\_MIN | 最小的值。 |
| PIVOT\_FLAG\_TOTAL\_ROW | 添加一列，其中包含每行的总值。如果 `iColumn` 为 -1，则忽略此标志。 |
| PIVOT\_FLAG\_TOTAL\_COL | 添加一行，其中包含每列的总值。 |

`nSortRow`

指定应用于行的排序标志组合。如果此项为 0，则不会执行排序。

| 值 | 含义 |
| --- | --- |
| NORM\_IGNORECASE | 忽略大小写。 |
| NORM\_IGNOREKANATYPE | 平假名和片假名字符比较相等。 |
| NORM\_IGNORENONSPACE | 忽略非间距字符。 |
| NORM\_IGNORESYMBOLS | 忽略符号。 |
| NORM\_IGNOREWIDTH | 忽略半角和全角字符之间的差异。 |
| SORT\_ASCEND | 按升序排序。如果未指定此标志，则按降序排序。 |
| SORT\_BINARY\_COMPARISON | 使用更快的二进制排序算法进行排序，该算法忽略区域设置信息。 |
| SORT\_DATE | 对日期和时间进行排序。 |
| SORT\_DIGITSASNUMBERS | 即使按字母顺序排序，数字也按数字排序。 |
| SORT\_ENABLED | 启用排序。如果未指定此标志，则不进行排序。 |
| SORT\_IGNORE\_PREFIX | 使用按数字升序排序或按数字降序排序命令时，将忽略前导非数字字符。 |
| SORT\_IPV4 | 对 IPv4 地址进行排序。 |
| SORT\_IPV6 | 对 IPv6 地址进行排序。 |
| SORT\_LENGTH | 按字符数对字符串进行排序。 |
| SORT\_LENGTH\_VIEW | 使用按文本长度从短到长排序或按文本长度从长到短排序命令时，全角字符被视为 2 个字符。 |
| SORT\_NUM | 对数字进行排序。在 26.5.3 及更早的版本中，此值会返回 E\_INVALIDARG。请改用 SORT\_TEXT 和 SORT\_DIGITSASNUMBERS 的组合。 |
| SORT\_GROUP\_IDENTICAL | 按出现次数排序时将相同的字符串群组。 必须与 SORT\_OCCURRENCE 一起指定。 |
| SORT\_OCCURRENCE | 按出现次数排序。 |
| SORT\_STABLE | 使用稳定排序。稳定排序会维护相同记录的相对顺序，但会比较慢。 |
| SORT\_STRINGSORT | 标点符号的处理方式与符号相同。 |
| SORT\_TEXT | 对文本进行排序。 |
| SORT\_WORDS | 按单词数对字符串进行排序。 |

`nSortColumn`

指定包含要应用于列的排序标志的组合。如果此项为 0，则不会执行排序。这些标志与 `nSortRow` 参数相同。

`pszLocale`

指定用于排序的区域设置，例如：“en-US”。如果此项为空或省略，则使用在 **自定义** 对话框的 **排序** 页面中指定的区域设置。

`pszTotalRowLabel`

指定行的总值的标题标签。只有在 `nFlags` 参数中指定 PIVOT\_FLAG\_TOTAL\_ROW 时才使用此参数。标签必须少于 MAX\_TOTAL\_LABEL (80) 个字符。

`pszTotalColLabel`

指定列的总值的标题标签。只有在 `nFlags` 参数中指定 PIVOT\_FLAG\_TOTAL\_COL 时才使用此参数。标签必须少于 MAX\_TOTAL\_LABEL (80) 个字符。

`nDecimalPlaces`

指定值的小数位数。如果为 0，所有值都会作为整数读取，每个单元格中小数点后的数字会被忽略。PIVOT\_TYPE\_COUNT 不使用此值。

## 返回值

如果失败，则返回值为负值。

在快速查看模式下，返回值为 E\_NOTIMPL。

## 示例

下面的示例创建一个数据透视表，按第一列（行）和第二列（列）的每个值计算第三列的总和。列号从 0 开始。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const UINT nSort = SORT_ENABLED | SORT_ASCEND | SORT_TEXT;
	Editor_PivotTable( hwndView, 0, 1, 2, PIVOT_TYPE_SUM | PIVOT_FLAG_TOTAL_ROW | PIVOT_FLAG_TOTAL_COL, nSort, nSort, L"", L"Total", L"Total", 0 );
}
```

此代码用于替换[你的第一个插件 (教程)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函数。

## 支持版本

支持 EmEditor Professional 21.4 或之后的版本。
