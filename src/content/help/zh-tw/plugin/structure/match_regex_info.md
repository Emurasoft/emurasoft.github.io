# MATCH\_REGEX\_INFO

用於 [Editor\_MatchRegex 內嵌函式](../macro/editor_matchregex) ( [EE\_MATCH\_REGEX 消息](../message/ee_match_regex)) 中。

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

## 構成

`cbSize`

\[in\] 以位元為單位的數據結構大小。在發送 EE\_FIND\_REGEX 消息之前，把該成員設為sizeof( FIND\_REGEX\_INFO )。

`nFlags`

\[in\] 指定一個下列值得組合。

|     |     |
| --- | --- |
| FLAG\_FIND\_CASE | 區分大小寫。 |

`pszRegex`

\[in\] 指定一個要搜尋的規則運算式。

`pszText`

\[in\] 指定一個要搜尋的字符串。

`pszReplace`

\[in\] 指定一個替換運算式。

`pszResult`

\[out\] 指定一個指針指向接收替換後字符串的緩沖區。

`cchResult`

\[in\] 以字元為單位指定緩沖區的大小。

## 支持版本

支持 EmEditor 6.00 或之後的版本。
