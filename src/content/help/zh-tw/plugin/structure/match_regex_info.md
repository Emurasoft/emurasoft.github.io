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

設定成員之前，請先將結構初始化為零，例如使用 `= { 0 }`。此欄位之後未使用的位元組必須為 0。

`pszRegex`

\[in\] 指定一個必須與整個字串相符合的規則運算式。

`pszText`

\[in\] 指定一個要與規則運算式比對的字串。

`pszReplace`

\[in\] 指定一個取代運算式。

`pszResult`

\[out\] 指定一個指標指向緩衝區，該緩衝區會接收依取代運算式為符合結果產生的字串。不包括 `pszText` 的其餘部分。如果沒有符合的結果，緩衝區不會變更。如果 `pszReplace` 為 NULL 或 `cchResult` 為 0，則不使用此欄位。

`cchResult`

\[in\] 以字元為單位指定緩衝區的大小。緩衝區必須足以容納整個字串和終止空字元。字串不會被截斷。

## 支援版本

支援 EmEditor 6.00 或之後的版本。但是， `pszReplace`、 `pszResult` 以及 `cchResult` 欄位是在 EmEditor 9.00 中新增的。
