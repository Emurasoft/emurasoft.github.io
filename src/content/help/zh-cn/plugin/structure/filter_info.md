# FILTER\_INFO

用于 [EE\_FILTER](../message/ee_filter) 消息。此结构已过时。新插件应使用 [FILTER\_INFO\_EX 结构](filter_info_ex)。

```cpp
typedef struct _FILTER_INFO {
	UINT cbSize;
	UINT flags;
	int iColumn;
	LPCWSTR pszFilter;
	INT_PTR xBegin;
	INT_PTR xEnd;
} FILTER_INFO;
```

## 字段

`cbSize`

指定这个结构的大小，sizeof( FILTER\_INFO )。

`flags`

指定一个下列值的组合。

| 值 | 含义 |
| --- | --- |
| FLAG\_FIND\_CASE | 大小写需符合。 |
| FLAG\_FIND\_CONTINUE | 指定下次调用的 EE\_FILTER 消息不会清除筛选。在调用这个消息之后，这个筛选不会被马上应用。你可以在你要进行多个级别的筛选时，使用这个标志。它与 FLAG\_FIND\_KEEP\_PREVIOUS 标志类似，但由于实际的筛选不会在每次调用消息时被应用，在有多个筛选级别时，这个方法更快。 |
| FLAG\_FIND\_ESCAPE | 使用转义序列。 |
| FLAG\_FIND\_KEEP\_PREVIOUS | 指定 EE\_FILTER 消息不会在应用新筛选前清除已存在的筛选。你可以在你要进行多个级别的筛选时，使用这个标志。 |
| FLAG\_FIND\_LOGICAL\_OR | 在多级筛选的情况下，指定与上一级别进行逻辑或运算 (logical OR)。支持 Version 15.0 或之后的版本。 |
| FLAG\_FIND\_NEGATIVE | 排除与指定字符串匹配的行。 |
| FLAG\_FIND\_ONLY\_WORD | 整个单词需匹配。 |
| FLAG\_FIND\_REG\_EXP | 使用一个正则表达式。 |
| FLAG\_FIND\_REMOVE\_LAST | 删除前一次添加的筛选级别。支持 Version 14.8 或之后的版本。 |

`iColumn`

指定你想要搜索的文本的列索引（从零开始）。如果你想要搜索整行，请指定 -1。如果你要用 `xBegin` 和 `xEnd` 以字符为单位指定文本的开始和结束位置，请指定 -2。

`pszFilter`

指定一个要搜索的字符串。

`xBegin`

指定你想要在每行中搜索的文本的第一个字符的索引（从零开始，用逻辑字符数）；如果要搜索行尾的若干个字符，请指定 -1，并用 `xEnd` 指定字符数。要使这个字段有效，`iColumn` 值必须是 -2。

`xEnd`

指定你想要在每行中搜索的文本之后的那个字符的索引（从零开始，用逻辑字符数）；如果要搜索该行所有剩下的文本，请指定 -1。要使这个字段有效，`iColumn` 值必须是 -2。

## 版本

支持 EmEditor Professional 14.7 或之后的版本。
