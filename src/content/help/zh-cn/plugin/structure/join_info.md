# JOIN\_INFO

用于 [EE\_JOIN](../message/ee_join) 消息。

```cpp
typedef struct _JOIN_INFO {
	UINT cbSize;
	UINT flags;
	LPCWSTR pszDocument1;
	LPCWSTR pszDocument2;
	LPCWSTR pszColumn1;
	LPCWSTR pszColumn2;
	LPCWSTR pszSelect;
	UINT iDocument3;
	int nLimit;
	LPCWSTR pszSeparator;
} JOIN_INFO;
```

## 字段

`cbSize`

指定这个结构的大小，sizeof( JOIN\_INFO )。也接受 JOIN\_INFO\_V1\_SIZE，此时不使用 `nLimit` 和 `pszSeparator` 字段。

`flags`

指定一个下列值的组合。

| 值 | 含义 |
| --- | --- |
| JOIN\_FLAG\_UNIQUE\_KEY\_1 | 在第一个文档中的指定列包含一个唯一键。 |
| JOIN\_FLAG\_UNIQUE\_KEY\_2 | 在第二个文档中的指定列包含一个唯一键。 |
| JOIN\_FLAG\_INCLUDE\_ALL\_1 | 第一个文档中的所有行都会被包括在输出中。输出文档将包含空的单元格如果第一个文档中的行没有匹配的结果。 |
| JOIN\_FLAG\_INCLUDE\_ALL\_2 | 第二个文档中的所有行都会被包括在输出中。输出文档将包含空的单元格如果第二个文档中的行没有匹配的结果。 |
| JOIN\_FLAG\_MATCH\_CASE | 匹配大小写。 |
| JOIN\_FLAG\_SIMPLE\_JOIN | 合并两个文档而不比较键。如果指定了此标志，则会忽略 `pszColumn1` 和 `pszColumn2` 参数。 |
| JOIN\_FLAG\_IGNORE\_HEADINGS\_1 | 忽略第一个文档中的标题，以便将第一个文档中的标题保留在合并的文档中。 |
| JOIN\_FLAG\_IGNORE\_HEADINGS\_2 | 忽略第二个文档中的标题。 |
| JOIN\_FLAG\_CONTAIN | Key1 包含 Key2。 |
| JOIN\_FLAG\_START\_WITH | Key1 以 Key2 开始。 |
| JOIN\_FLAG\_END\_WITH | Key1 以 Key2 结尾。 |
| JOIN\_FLAG\_MATCH\_SPLIT\_BOTH | 两个拆分的字符串都匹配。 |
| JOIN\_FLAG\_MATCH\_SPLIT\_ONE | Key1 匹配拆分的 Key2。 |
| JOIN\_FLAG\_FUZZY | 使用模糊匹配。 此标志不能与 JOIN\_FLAG\_END\_WITH、JOIN\_FLAG\_MATCH\_SPLIT\_BOTH 或 JOIN\_FLAG\_MATCH\_SPLIT\_ONE 结合使用。此标志会使过程变慢。 |
| JOIN\_FLAG\_SWAP | Key1 和 Key2 互换，如果还指定了 JOIN\_FLAG\_CONTAIN，JOIN\_FLAG\_START\_WITH，JOIN\_FLAG\_END\_WITH，或 JOIN\_FLAG\_MATCH\_SPLIT\_ONE。 |

`pszDocument1`

指定字符串来识别第一个文档。这个值可以是文件名，文件名以及路径，或一个冒号 (:) 后跟当前群组中指定文档的索引号。例如，"filename.csv"，"C:\\data\\filename.csv" (如果是 JavaScript，"C:\\\data\\\filename.csv")，或 ":2"。

`pszDocument2`

指定字符串来识别第二个文档。这个值的格式与 pszDocument1 格式相同。

`pszColumn1`

指定字符串来识别第一个文档的键列。这个值可以是指定列的第一行或一个冒号 (:) 后跟指定列的索引号。例如，"first\_name" 或 ":5"。

`pszColumn2`

指定字符串来识别第二个文档的键列。这个值的格式与 pszColumn1 格式相同。

`pszSelect`

指定字符串来选择要包括在输出文档中的列。例如，"file1.csv>column1,file2.csv>column2"。

`iDocument3`

函数返回时，这个字段会包含输出文档的索引（从零开始）。

`nLimit`

指定每个单元格的最大拆分数。如果指定 0，则不限制拆分数。除非指定了 JOIN\_FLAG\_MATCH\_SPLIT\_BOTH 或 JOIN\_FLAG\_MATCH\_SPLIT\_ONE，否则忽略此字段。

`pszSeparator`

指定拆分单元格时用作分隔符的字符串。除非指定了 JOIN\_FLAG\_MATCH\_SPLIT\_BOTH 或 JOIN\_FLAG\_MATCH\_SPLIT\_ONE，否则忽略此字段。

## 版本

支持 EmEditor 14.8 或之后的版本。
