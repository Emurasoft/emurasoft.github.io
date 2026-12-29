# Editor\_Sort

排序文档。你能用这个内联函数或明确地发送 [EE\_SORT](../message/ee_sort) 消息。

```cpp
HRESULT Editor_Sort( HWND hwnd, UINT nFlags, LPCWSTR pszLocale, int nNumOfColumns, COLUMN_INFO* anColumns, BOOL* pbModified );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`nFlags`

指定下列值的组合。

| 值 | 含义 |
| --- | --- |
| NORM\_IGNORECASE | 忽略大小写。 |
| NORM\_IGNOREKANATYPE | 平假名和片假名字符相等。 |
| NORM\_IGNORENONSPACE | 忽略非空格字符。 |
| NORM\_IGNORESYMBOLS | 忽略符号。 |
| NORM\_IGNOREWIDTH | 忽略半角和全角字符之间的差别。 |
| SORT\_ASCEND | 按升序排序。如果未指定此标志，则按降序排序。 |
| SORT\_BINARY\_COMPARISON | 用快速二进制比较来排序。将忽略区域设置信息。 |
| SORT\_COLUMNS | 对列进行排序。如果未指定，则消息对行进行排序。 |
| SORT\_DATE | 对日期和时间进行排序。 |
| SORT\_DELETE\_DUPLICATE | 如果还指定了 SORT\_COLUMNS，则删除指定行中具有相同单元格的列。 |
| SORT\_DIGITSASNUMBERS | 即使按字母顺序排序，数字也会作为序号被排序。 |
| SORT\_DIGIT\_GROUPING | 允许对数字进行数字分组。 |
| SORT\_IGNORE\_PREFIX | 当用数字升序或数字降序命令时，排序时前导非数字字符会被忽略。 |
| SORT\_INSPECT\_NOT\_SEL\_ONLY | 检查整行即使存在垂直选择或多重选择时。此值与 SORT\_REMOVE\_EMPTY 相同；如果指定了 SORT\_COLUMNS，此值被解读为 SORT\_REMOVE\_EMPTY。 |
| SORT\_IPV4 | 对 IPv4 地址进行排序。 |
| SORT\_IPV6 | 对 IPv6 地址进行排序。 |
| SORT\_LENGTH | 按字符数对字符串排序。 |
| SORT\_LENGTH\_VIEW | 当选择按文本长度排序命令时，全角字符会被视为 2 个字符。 |
| SORT\_MOVE\_CURSOR | 排序时，光标会移动到正确的位置。 |
| SORT\_NUM | 对数字进行排序。 |
| SORT\_GROUP\_IDENTICAL | 按出现次数对相同的字符串进行群组。必须与 SORT\_OCCURRENCE 一起指定。 |
| SORT\_OCCURRENCE | 按出现次数排序。 |
| SORT\_RANDOM | 随机排序。 |
| SORT\_REMOVE\_EMPTY | 如果还指定了 SORT\_COLUMNS，则删除指定行中包含空单元格的列。此值与 SORT\_INSPECT\_NOT\_SEL\_ONLY 相同。 |
| SORT\_REVERSE | 反向排序。 |
| SORT\_SIMILARITY | 按与当前行的相似度排序。支持 Version 25.1 或之后的版本。 |
| SORT\_SELECTION\_ONLY | 仅排序选取部分。 |
| SORT\_STABLE | 使用平稳排序。平稳排序维护记录的相对顺序，但通常较慢。 |
| SORT\_STRINGSORT | 把标点符号视为符号。 |
| SORT\_TEXT | 对文本进行排序。 |
| SORT\_UNQUOTE\_CELLS | 比较 CSV 文档单元格中未加引号的字符串。例如，当单元格字符串是 _"a""b"_ 时，要比较的实际字符串将是 _a"b_。 |
| SORT\_WORDS | 按字数对字符串排序。 |

如果未指定 SORT\_COLUMNS，则从此参数中只读取 SORT\_SELECTION\_ONLY 和比较选项（NORM\_IGNORECASE、NORM\_IGNOREKANATYPE、NORM\_IGNORENONSPACE、NORM\_IGNORESYMBOLS、NORM\_IGNOREWIDTH、SORT\_BINARY\_COMPARISON、SORT\_DIGITSASNUMBERS、SORT\_DIGIT\_GROUPING、SORT\_GROUP\_IDENTICAL、SORT\_IGNORE\_PREFIX、SORT\_INSPECT\_NOT\_SEL\_ONLY、SORT\_LENGTH\_VIEW、SORT\_MOVE\_CURSOR、SORT\_STABLE、SORT\_STRINGSORT、SORT\_UNQUOTE\_CELLS），它们适用于所有列。排序类型（SORT\_TEXT、SORT\_NUM、SORT\_DATE、SORT\_LENGTH、SORT\_WORDS、SORT\_OCCURRENCE、SORT\_RANDOM、SORT\_REVERSE、SORT\_SIMILARITY、SORT\_IPV4 或 SORT\_IPV6）、SORT\_ASCEND 和 SORT\_DELETE\_DUPLICATE 必须在每个 [COLUMN\_INFO 结构](../structure/column_info) 的 `nFlags` 成员中指定。如果指定了 SORT\_COLUMNS，`nNumOfColumns` 必须为 1，并且此参数会与 COLUMN\_INFO 结构的 `nFlags` 成员组合。

`pszLocale`

指定排序的区域设置信息。如果该值为空，将使用在自定义对话框中指定的区域设置。

`pbModified`

指针指向一个变量，如果在处理消息时修改文档，则该变量将设置为 TRUE，否则将设置为 FALSE。

`nNumOfColumns`

指定在 `anColumns` 字段中指定的列数。

`anColumns`

指定一个 [COLUMN\_INFO 结构](../structure/column_info) 数组，每个结构包含要排序的列和要使用的标志。此字段不能为NULL。

## 返回值

返回 HRESULT 值。0 或正值表示成功，负值表示失败。

## 示例

下面的示例按第二列对 CSV 文档进行排序，将该列视为数字，从大到小排列。标题不参与排序。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	COLUMN_INFO ci = { 0 };
	ci.iCol = 1;            // 第二列
	ci.nFlags = SORT_NUM;   // 要从小到大排序，请加上 SORT_ASCEND
	Editor_Sort( hwndView, SORT_STABLE, L"", 1, &ci, NULL );
}
```

此代码用于替换[你的第一个插件 (教程)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函数。

## 支持版本

支持 EmEditor Professional Version 16.4 或之后的版本。
