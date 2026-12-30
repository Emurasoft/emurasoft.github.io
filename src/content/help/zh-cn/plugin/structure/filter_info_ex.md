# FILTER\_INFO\_EX

用于 [EE\_FILTER](../message/ee_filter) 和 [EE\_GET\_FILTER](../message/ee_get_filter) 消息。

```cpp
typedef struct _FILTER_INFO_EX {
	UINT cbSize;
	UINT64 flags;
	int iColumn;
	LPWSTR pszFilter;
	INT_PTR xBegin;
	INT_PTR xEnd;
	UINT cchFilter;
	int nVisibleLinesAbove;
	int nVisibleLinesBelow;
} FILTER_INFO_EX;
```

## 字段

`cbSize`

指定这个结构的大小，sizeof( FILTER\_INFO\_EX )。

`flags`

指定一个下列值的组合。

| 值 | 含义 |
| --- | --- |
| FLAG\_FIND\_BOOKMARKED\_ONLY | 仅匹配书签行。此标志不能与 FLAG\_FIND\_UNBOOKMARKED\_ONLY 合用。 |
| FLAG\_FIND\_CASE | 大小写需符合。 |
| FLAG\_FIND\_CONTINUE | 指定下次调用的 EE\_FILTER 消息不会清除筛选。在调用这个消息之后，这个筛选不会被马上应用。你可以在你要进行多个级别的筛选时，使用这个标志。它与 FLAG\_FIND\_KEEP\_PREVIOUS 标志类似，但由于实际的筛选不会在每次调用消息时被应用，在有多个筛选级别时，这个方法更快。 |
| FLAG\_FIND\_CR\_LF | 匹配换行符为“CR + LF”的行。此标志必须与 FLAG\_FIND\_MATCH\_NL 结合使用。 |
| FLAG\_FIND\_CR\_ONLY | 匹配换行符为“仅 CR”的行。此标志必须与 FLAG\_FIND\_MATCH\_NL 结合使用。 |
| FLAG\_FIND\_ESCAPE | 使用转义序列。 |
| FLAG\_FIND\_FUZZY | 使用模糊匹配。支持 Version 22.0 或之后的版本。 |
| FLAG\_FIND\_KEEP\_PREVIOUS | 指定 EE\_FILTER 消息不会在应用新筛选前清除已存在的筛选。你可以在你要进行多个级别的筛选时，使用这个标志。 |
| FLAG\_FIND\_LOGICAL\_OR | 在多级筛选的情况下，指定与上一级别进行逻辑或运算 (logical OR)。 |
| FLAG\_FIND\_LF\_ONLY | 匹配换行符为“仅 LF”的行。此标志必须与 FLAG\_FIND\_MATCH\_NL 结合使用。 |
| FLAG\_FIND\_LINK\_FILE | 指定 `pszFilter` 是链接文件的文件路径，该链接文件包含多个由换行符分隔的搜索字符串。如果一行中包含制表符，则搜索字符串是第一个不包含制表符的字符串。 `pszFilter` 可以是相对于 EmEditor 安装路径的相对路径。它可以包含环境变量，例如 %USERPROFILE%。支持 Version 21.6 或之后的版本。 |
| FLAG\_FIND\_MATCH\_NL | 匹配指定的换行符。此标志应与 FLAG\_FIND\_CR\_ONLY，FLAG\_FIND\_CR\_LF，FLAG\_FIND\_LF\_ONLY，和/或 FLAG\_FIND\_NL\_OTHERS 结合使用。 |
| FLAG\_FIND\_NEGATIVE | 排除与指定字符串匹配的行。 |
| FLAG\_FIND\_NL\_OTHERS | 匹配没有换行符的行。这些行包括文件的最后一行以及非常长的行，例如继续到下一行而没有换行符的行。此标志必须与 FLAG\_FIND\_MATCH\_NL 结合使用。 |
| FLAG\_FIND\_NUMBER\_RANGE | 匹配数字范围。此标志不能与 FLAG\_FIND\_ESCAPE 或 FLAG\_FIND\_REG\_EXP 合用。 |
| FLAG\_FIND\_ONLY\_WORD | 整个单词需匹配。 |
| FLAG\_FIND\_REG\_EXP | 使用一个正则表达式。 |
| FLAG\_FIND\_REMOVE\_LAST | 删除前一次添加的筛选级别。 |
| FLAG\_FIND\_UNBOOKMARKED\_ONLY | 仅匹配不是书签行的行。此标志不能与 FLAG\_FIND\_BOOKMARKED\_ONLY 合用。 |
| FLAG\_FIND\_WHOLE\_STRING | 匹配整个字符串。 |
| FLAG\_FILTER\_BEGIN | 指定一个开始筛选。此标志不能与 FLAG\_FILTER\_END 合用。支持 Version 20.1 或之后的版本。 |
| FLAG\_FILTER\_END | 指定一个结束筛选。此标志不能与 FLAG\_FILTER\_BEGIN 合用。支持 Version 20.1 或之后的版本。 |

`iColumn`

指定你想要搜索的文本的列索引（从零开始）。如果你想要搜索整行，请指定 -1。如果你要用 `xBegin` 和 `xEnd` 以字符为单位指定文本的开始和结束位置，请指定 -2。

`pszFilter`

指定一个要搜索的字符串。

`xBegin`

指定你想要在每行中搜索的文本的第一个字符的索引（从零开始，用逻辑字符数）；如果要搜索行尾的若干个字符，请指定 -1，并用 `xEnd` 指定字符数。要使这个字段有效，`iColumn` 值必须是 -2。

`xEnd`

指定你想要在每行中搜索的文本之后的那个字符的索引（从零开始，用逻辑字符数）；如果要搜索该行所有剩下的文本，请指定 -1。要使这个字段有效，`iColumn` 值必须是 -2。

`cchFilter`

用字符数指定要检索的字符串的缓冲区大小。缓冲区必须足够容纳整个字符串和终止空字符。字符串不会被截断。

`nVisibleLinesAbove`

指定要在匹配行上方显示的额外的可见行数，范围为 0 到 20。如果指定了 -1，则使用先前使用的值。EE\_GET\_FILTER 消息不设置此字段。请改用指定了 EI\_GET\_FILTER\_VISIBLE\_LINES\_ABOVE 的 EE\_INFO 消息。

`nVisibleLinesBelow`

指定要在匹配行下方显示的额外的可见行数，范围为 0 到 20。如果指定了 -1，则使用先前使用的值。EE\_GET\_FILTER 消息不设置此字段。请改用指定了 EI\_GET\_FILTER\_VISIBLE\_LINES\_BELOW 的 EE\_INFO 消息。

## 版本

支持 EmEditor Professional 16.0 或之后的版本。
