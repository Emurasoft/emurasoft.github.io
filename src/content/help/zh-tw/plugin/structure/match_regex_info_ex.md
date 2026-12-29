# MATCH\_REGEX\_INFO\_EX

用於 [Editor\_MatchRegex 內嵌函式](../macro/editor_matchregex) ( [EE\_MATCH\_REGEX 訊息](../message/ee_match_regex)) 中。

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

## 成員

`cbSize`

\[in\] 這個資料結構的大小，以位元組為單位。在傳送 EE\_MATCH\_REGEX 訊息之前，把這個成員設為 sizeof( MATCH\_REGEX\_INFO\_EX ) 。

`nFlags`

\[in\] 指定一個下列值的組合。

| 值 | 含義 |
| --- | --- |
| FLAG\_FIND\_CASE | 區分大小寫。 |
| FLAG\_FIND\_FUZZY | 此特殊旗標使用模糊比對，並停用規則運算式。您不能將模糊比對與規則運算式結合使用。不能與 FLAG\_FIND\_REGEX\_BOOST，FLAG\_FIND\_REGEX\_ONIGMO，FLAG\_FIND\_REGEX\_ONIGMO\_PERL，或 FLAG\_FIND\_SEPARATE\_CRLF 合用。支援 22.0 或之後的版本。 |
| FLAG\_FIND\_REGEX\_BOOST | 把 Boost.Regex 作為規則運算式引擎。 |
| FLAG\_FIND\_REGEX\_ONIGMO | 把 Onigmo 作為規則運算式引擎，Ruby 語法。 |
| FLAG\_FIND\_REGEX\_ONIGMO\_PERL | 使用 Onigmo 作為規則運算式引擎，Perl 語法。支援 24.4 或之後的版本。 |
| FLAG\_FIND\_SEPARATE\_CRLF | 區分 CR 和 LF 。 |

`pszRegex`

\[in\] 指定一個必須與整個字串相符合的規則運算式。

`pszText`

\[in\] 指定一個要與規則運算式比對的字串。

`pszReplace`

\[in\] 指定一個取代運算式。

`pszResult`

\[out\] 指定一個指標指向緩衝區，該緩衝區會接收依取代運算式為符合結果產生的字串。不包括 `pszText` 的其餘部分。如果沒有符合的結果，緩衝區不會變更。如果 `pszReplace` 為 NULL 或 `cchResult` 為 0，則不使用此欄位。

`cchResult`

\[in\] 指定以字元為單位的緩衝區大小。緩衝區必須足以容納整個字串和終止空字元。字串不會被截斷。

## 版本

支援 Version 15.7 或之後的版本。
