# FIND\_REGEX\_INFO\_EX

用于 [Editor\_FindRegex 内联函数](../macro/editor_findregex) ( [EE\_FIND\_REGEX 消息](../message/ee_find_regex))中。

```cpp
typedef struct _FIND_REGEX_INFO_EX {
	size_t cbSize; // sizeof( FIND_REGEX_INFO_EX )
	UINT64 nFlags;
	LPCWSTR pszRegex;
	LPCWSTR pszText;
	LPCWSTR* ppszStart;
	LPCWSTR* ppszEnd;
	LPCWSTR* ppszNext;
	LPCWSTR pszReplace;
	LPWSTR pszResult;
	UINT cchResult;
	LPCWSTR pszStartAt;
	UINT nBackRefResult;
	UINT nBackRefBuf;
	BACK_REF BackRef[MAX_BACK_REF];
} FIND_REGEX_INFO_EX;
```

## 成员

`cbSize`

\[in\] 以字节为单位的数据结构大小。在发送 EE\_FIND\_REGEX 消息之前，把这个构成设为 sizeof( FIND\_REGEX\_INFO\_EX )。

`nFlags`

\[in\] 指定一个下列值的组合。

| 值 | 含义 |
| --- | --- |
| FLAG\_FIND\_CASE | 区分大小写。 |
| FLAG\_FIND\_FUZZY | 此特殊标志使用模糊匹配，并禁用正则表达式。您不能将模糊匹配与正则表达式结合使用。即不能与 FLAG\_FIND\_REGEX\_BOOST，FLAG\_FIND\_REGEX\_ONIGMO，FLAG\_FIND\_REGEX\_ONIGMO\_PERL，或 FLAG\_FIND\_SEPARATE\_CRLF 合用。 |
| FLAG\_FIND\_ONLY\_WORD | 仅搜索单词。 |
| FLAG\_FIND\_REGEX\_BOOST | 把 Boost.Regex 作为正则表达式引擎。 |
| FLAG\_FIND\_REGEX\_ONIGMO | 把 Onigmo 作为正则表达式引擎，Ruby 语法。 |
| FLAG\_FIND\_REGEX\_ONIGMO\_PERL | 使用 Onigmo 作为正则表达式引擎，Perl 语法。 |
| FLAG\_FIND\_SEPARATE\_CRLF | 区分 CR 和 LF 。 |

`pszRegex`

\[in\] 指定要搜索的正则表达式。

`pszText`

\[in\] 指定要搜索的字符串。

`ppszStart`

\[out\] 指针位于与正则表达式匹配的字符串的开始处。如果指定了 FLAG\_FIND\_FUZZY，则不会设置此指针。

`ppszEnd`

\[out\] 指针位于与正则表达式匹配的字符串的结尾处。如果指定了 FLAG\_FIND\_FUZZY，则不会设置此指针。

`ppszNext`

\[out\] 如果必要的话，指针位于下一个正则表达式搜索应当发生的位置。

`pszReplace`

\[in\] 指定一个替换表达式。

`pszResult`

\[out\] 指定一个指针指向要接收被替换的字符串的缓冲区。

`cchResult`

\[in\] 指定以字符为单位的缓冲区大小。

`pszStartAt`

\[in\] 指定搜索开始的起始位置。如果这个值是 NULL，搜索从字符串起始处开始 (pszText)。

`nBackRefResult`

\[out\] 返回储存在 BackRef 字段的向后引用的数目。

`nBackRefBuf`

\[in\] 这个字段应该是 MAX\_BACK\_REF 如果你想要接收向后引用，或 0 如果你不需要接收向后引用。

`BackRef`

\[out\] 返回向后引用。例如，BackRef\[0\] = \\0, BackRef\[1\] = \\1, BackRef\[2\] = \\2, ..., BackRef\[1000\] = \\k<1000>。每个元素是一个 BACK\_REF 结构。

```cpp
typedef struct _BACK_REF {
	UINT cchBegin;
	UINT cchEnd;
} BACK_REF;
```

`cchBegin` 是向后引用的开始处相对于 `pszText` 开头的偏移量 (以字符为单位)，`cchEnd` 是其结尾处的偏移量。

## 版本

支持 Version 15.7 或之后的版本。不过，`pszStartAt`、`nBackRefResult`、`nBackRefBuf` 和 `BackRef` 字段是在 15.9 版本中添加的。
