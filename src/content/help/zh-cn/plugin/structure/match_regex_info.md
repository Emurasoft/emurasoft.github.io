# MATCH\_REGEX\_INFO

用于 [Editor\_MatchRegex 内联函数](../macro/editor_matchregex) ( [EE\_MATCH\_REGEX 消息](../message/ee_match_regex)) 中。此结构已过时。较新的插件应改用 [MATCH\_REGEX\_INFO\_EX 结构](match_regex_info_ex)。

```cpp
typedef struct _MATCH_REGEX_INFO {
	size_t cbSize; // sizeof( MATCH_REGEX_INFO )
	UINT nFlags;
	LPCWSTR pszRegex;
	LPCWSTR pszText;
	LPCWSTR pszReplace;
	LPWSTR pszResult;
	UINT cchResult;
} MATCH_REGEX_INFO;
```

## 成员

`cbSize`

\[in\] 以字节为单位的数据结构大小。在发送 EE\_MATCH\_REGEX 消息之前，把该成员设为 sizeof( MATCH\_REGEX\_INFO )。

`nFlags`

\[in\] 指定一个下列值的组合。

| 值 | 含义 |
| --- | --- |
| FLAG\_FIND\_CASE | 区分大小写。 |

在设置成员之前，请将该结构初始化为零，例如使用 `= { 0 }`。此字段后面未使用的字节必须为 0。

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

支持 EmEditor 6.00 或之后的版本。但是， `pszReplace`、 `pszResult` 以及 `cchResult` 字段是在 EmEditor 9.00 中添加的。
