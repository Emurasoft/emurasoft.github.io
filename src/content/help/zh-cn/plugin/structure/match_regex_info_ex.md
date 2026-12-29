# MATCH\_REGEX\_INFO\_EX

用于 [Editor\_MatchRegex 内联函数](../macro/editor_matchregex) ( [EE\_MATCH\_REGEX 消息](../message/ee_match_regex)) 中。

```cpp
typedef struct _MATCH_REGEX_INFO_EX {
	size_t cbSize; // sizeof( MATCH_REGEX_INFO_EX )
	UINT64 nFlags;
	LPCWSTR pszRegex;
	LPCWSTR pszText;
	LPCWSTR pszReplace;
	LPWSTR pszResult;
	UINT cchResult;
} MATCH_REGEX_INFO_EX;
```

## 成员

`cbSize`

\[in\] 这个数据结构的大小，以字节为单位。在发送 EE\_MATCH\_REGEX 消息之前，把这个成员设为 sizeof( MATCH\_REGEX\_INFO\_EX ) 。

`nFlags`

\[in\] 指定一个下列值的组合。

| 值 | 含义 |
| --- | --- |
| FLAG\_FIND\_CASE | 区分大小写。 |
| FLAG\_FIND\_FUZZY | 此特殊标志使用模糊匹配，并禁用正则表达式。你不能将模糊匹配与正则表达式结合使用。即不能与 FLAG\_FIND\_REGEX\_BOOST，FLAG\_FIND\_REGEX\_ONIGMO，FLAG\_FIND\_REGEX\_ONIGMO\_PERL，或 FLAG\_FIND\_SEPARATE\_CRLF 合用。支持 Version 22.0 或之后的版本。 |
| FLAG\_FIND\_REGEX\_BOOST | 把 Boost.Regex 作为正则表达式引擎。 |
| FLAG\_FIND\_REGEX\_ONIGMO | 把 Onigmo 作为正则表达式引擎，Ruby 语法。 |
| FLAG\_FIND\_REGEX\_ONIGMO\_PERL | 使用 Onigmo 作为正则表达式引擎，Perl 语法。支持 Version 24.4 或之后的版本。 |
| FLAG\_FIND\_SEPARATE\_CRLF | 区分 CR 和 LF 。 |

`pszRegex`

\[in\] 指定整个字符串必须匹配的正则表达式。

`pszText`

\[in\] 指定要与正则表达式进行比较的字符串。

`pszReplace`

\[in\] 指定一个替换表达式。

`pszResult`

\[out\] 指定一个指针指向缓冲区，该缓冲区接收针对匹配项由替换表达式生成的字符串。其中不包括 `pszText` 的其余部分。如果没有匹配项，则不会更改缓冲区。如果 `pszReplace` 为 NULL 或 `cchResult` 为 0，则不使用此字段。

`cchResult`

\[in\] 指定以字符为单位的缓冲区大小。缓冲区必须足够大，能够容纳整个字符串和终止空字符。字符串不会被截断。

## 版本

支持 Version 15.7 或之后的版本。
