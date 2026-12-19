# MATCH\_REGEX\_INFO

用於 [Editor\_MatchRegex 內嵌函式](../macro/editor_matchregex) ( [EE\_MATCH\_REGEX 訊息](../message/ee_match_regex)) 中。此結構已過時。新的外掛程式應使用 [MATCH\_REGEX\_INFO\_EX 結構](match_regex_info_ex)。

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

## 成員

`cbSize`

\[in\] 以位元組為單位的資料結構大小。在傳送 EE\_MATCH\_REGEX 訊息之前，把該成員設為 sizeof( MATCH\_REGEX\_INFO )。

`nFlags`

\[in\] 指定一個下列值的組合。

| 值 | 含義 |
| --- | --- |
| FLAG\_FIND\_CASE | 區分大小寫。 |

`pszRegex`

\[in\] 指定一個要搜尋的規則運算式。

`pszText`

\[in\] 指定一個要搜尋的字串。

`pszReplace`

\[in\] 指定一個取代運算式。

`pszResult`

\[out\] 指定一個指標指向接收取代後字串的緩衝區。

`cchResult`

\[in\] 以字元為單位指定緩衝區的大小。

## 支援版本

支援 EmEditor 6.00 或之後的版本。但是， `pszReplace`、 `pszResult` 以及 `cchResult` 欄位是在 EmEditor 9.00 中新增的。
