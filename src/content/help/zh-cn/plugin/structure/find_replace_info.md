# FIND\_REPLACE\_INFO

用于 [EE\_FIND\_REPLACE 消息](../message/ee_find_replace) 中。

```cpp
typedef struct _FIND_REPLACE_INFO {
	UINT cbSize;
	UINT64 nFlags;
	LPCWSTR pszFind;
	LPCWSTR pszReplace;
	UINT64 nCount;
	UINT64 nMatchedLines;
} FIND_REPLACE_INFO;
```

## 构成

`cbSize`

\[in\] 这个数据结构的大小，以字节为单位。在发送 EE\_FIND\_REPLACE 消息之前，把这个成员设为 sizeof( FIND\_REPLACE\_INFO )。

`nFlags`

\[in\] 指定一个下列值的组合。

| 值 | 含义 |
| --- | --- |
| FLAG\_FIND\_AROUND | 移动到文本的开始/结束处。 |
| FLAG\_FIND\_BOL | 正则表达式 ‘^’ 可匹配选区的开头。支持 Version 17.4 或之后的版本。 |
| FLAG\_FIND\_BOOKMARK | 在有匹配的字符串的行上设置书签。 |
| FLAG\_FIND\_CASE | 区分大小写。 |
| FLAG\_FIND\_COUNT | 计算匹配字符串的出现次数。 |
| FLAG\_FIND\_COUNT\_FREQUENCY | 根据提取结果创建一个常用字符串表。必须与 FLAG\_FIND\_EXTRACT 合用，并且还必须与 FLAG\_FIND\_LINE\_ONLY 或 FLAG\_FIND\_MATCHED\_ONLY 合用。必须启用窗口标签页。支持 Version 19.5 或之后的版本。 |
| FLAG\_FIND\_EMBEDDED\_NL | 匹配 CSV 文档中的嵌入式换行符，不匹配其他换行符。 |
| FLAG\_FIND\_EOL | 正则表达式 ‘$’ 可匹配选区的末尾。支持 Version 17.4 或之后的版本。 |
| FLAG\_FIND\_ESCAPE | 使用转义序列。 |
| FLAG\_FIND\_EXTRACT | 把匹配的行提取到一个新的文档中。 |
| FLAG\_FIND\_FILENAMES\_ONLY | 仅提取文件名。必须与 FLAG\_FIND\_EXTRACT 合用。不能与 FLAG\_FIND\_LINE\_ONLY 或 FLAG\_FIND\_MATCHED\_ONLY 合用。 |
| FLAG\_FIND\_LINE\_ONLY | 仅提取包含搜索字符串的整行。该值与 FLAG\_FIND\_OUTPUT\_DISPLAY 相同。必须与 FLAG\_FIND\_EXTRACT 合用。 |
| FLAG\_FIND\_MATCHED\_ONLY | 仅提取匹配的字符串。必须与 FLAG\_FIND\_EXTRACT 合用。 |
| FLAG\_FIND\_FUZZY | 使用模糊匹配。支持 Version 22.0 或之后的版本。 |
| FLAG\_FIND\_INSERT\_COLUMN | 将匹配的字符串提取到 CSV 文档的新列中。必须选择一个或多个列。必须与 FLAG\_FIND\_EXTRACT 结合使用。 |
| FLAG\_FIND\_LINK\_FILE | 指定 `pszFind` 是链接文件的文件路径，该链接文件包含多个由换行符分隔的搜索字符串。不能用于替换单个字符串。支持 Version 21.6 或之后的版本。 |
| FLAG\_FIND\_LOOKAROUND | 只在选区内进行正则表达式搜索时用前后断言。支持 Version 17.4 或之后的版本。 |
| FLAG\_FIND\_NEXT | 从光标处往下搜索字符串。如果没有设置该标志，则往上搜索字符串。 |
| FLAG\_FIND\_NO\_OVERLAP | 查找下一个或上一个匹配项时，不匹配重叠字符串。 |
| FLAG\_FIND\_NO\_PROMPT | 即使没有找到任何字符串，也不显示对话框。 |
| FLAG\_FIND\_NUMBER\_RANGE | 匹配数字范围。此标志不能与FLAG\_FIND\_ESCAPE或FLAG\_FIND\_REG\_EXP组合使用。 |
| FLAG\_FIND\_ONLY\_WORD | 匹配整个单词。 |
| FLAG\_FIND\_OPEN\_DOC | 在同一个框架窗口中，搜索所有打开的文档。 |
| FLAG\_FIND\_OUTPUT | 将提取结果显示为输出栏中的列表。必须与 FLAG\_FIND\_EXTRACT 结合使用。 |
| FLAG\_FIND\_REG\_EXP | 使用正则表达式。 |
| FLAG\_FIND\_REGEX\_BOOST | 把 Boost.Regex 作为正则表达式引擎。 |
| FLAG\_FIND\_REGEX\_ONIGMO | 把 Onigmo 作为正则表达式引擎，Ruby 语法。 |
| FLAG\_FIND\_REGEX\_ONIGMO\_PERL | 使用 Onigmo 作为正则表达式引擎，Perl 语法。支持 Version 24.4 或之后的版本。 |
| FLAG\_FIND\_SAVE\_HISTORY | 为重复搜索保存搜索过的字符串。 |
| FLAG\_FIND\_SELECT\_ALL | 选择所有匹配的字符串。 |
| FLAG\_FIND\_SEPARATE\_CRLF | 区分 CR 和 LF 。 |
| FLAG\_FIND\_SEL\_ONLY | 仅搜索选区。 |
| FLAG\_REPLACE\_ALL | 替换所有匹配结果。 |
| FLAG\_REPLACE\_SEL\_ONLY | 当与 FLAG\_REPLACE\_ALL 一起指定时，仅在选区中替换。 |

`pszFind`

\[in\] 指定要搜索的字符串。

`pszReplace`

\[in\] 指定要替换的字符串。如果不替换的话，这个值必须是 NULL 。如果指定了 FLAG\_FIND\_EXTRACT，则不会更改文档，而是提取替换后的字符串。在这种情况下，该值必须为 NULL 或非空字符串；如果该值不是 NULL，则还必须指定 FLAG\_FIND\_REG\_EXP 或 FLAG\_FIND\_NUMBER\_RANGE。

`nCount`

\[out\] 当 nFlags 包含 FLAG\_FIND\_COUNT、FLAG\_FIND\_BOOKMARK、FLAG\_FIND\_SELECT\_ALL、FLAG\_FIND\_EXTRACT 或 FLAG\_REPLACE\_ALL 时，返回匹配的次数。当该结构是批处理中的一项时，不会设置此字段。请参阅 [BATCH\_INFO](batch_info) 或 [BATCH\_GREP\_INFO](batch_grep_info) 结构的 `nTotalCount`。

`nMatchedLines`

\[out\] 当 nFlags 包含 FLAG\_FIND\_COUNT、FLAG\_FIND\_BOOKMARK、FLAG\_FIND\_SELECT\_ALL、FLAG\_FIND\_EXTRACT 或 FLAG\_REPLACE\_ALL 时，返回匹配的行数。当该结构是批处理中的一项时，不会设置此字段。请参阅 [BATCH\_INFO](batch_info) 或 [BATCH\_GREP\_INFO](batch_grep_info) 结构的 `nTotalCount`。

## 版本

支持 Version 15.7 或之后的版本。
