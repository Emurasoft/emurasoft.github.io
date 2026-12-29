# FIND\_REGEX\_INFO

用於 [Editor\_FindRegex 內嵌函式](../macro/editor_findregex) ( [EE\_FIND\_REGEX 訊息](../message/ee_find_regex)) 中。此結構已經過時了。新外掛應使用 [FIND\_REGEX\_INFO\_EX 結構](find_regex_info_ex)。

```cpp
typedef struct _FIND_REGEX_INFO {
	size_t cbSize; // sizeof( FIND_REGEX_INFO )
	UINT nFlags;
	LPCWSTR pszRegex;
	LPCWSTR pszText;
	LPCWSTR* ppszStart;
	LPCWSTR* ppszEnd;
	LPCWSTR* ppszNext;
	LPCWSTR pszReplace; // new v9
	LPWSTR pszResult; // new v9
	UINT cchResult; // new v9
} FIND_REGEX_INFO;
```

## 成員

`cbSize`

\[in\] 以位元組為單位的資料結構大小。在傳送 EE\_FIND\_REGEX 訊息之前，把該成員設為 sizeof( FIND\_REGEX\_INFO )。

`nFlags`

\[in\] 指定一個下列值的組合。

| 值 | 含義 |
| --- | --- |
| FLAG\_FIND\_CASE | 區分大小寫。 |
| FLAG\_FIND\_ONLY\_WORD | 符合整個單字。 |

設定成員之前，請先將結構初始化為零，例如使用 `= { 0 }`。此欄位之後未使用的位元組必須為 0。

`pszRegex`

\[in\] 指定一個要搜尋的規則運算式。

`pszText`

\[in\] 指定一個要搜尋的字串。

`ppszStart`

\[out\] 指標位於與規則運算式符合的字串的開始處。

`ppszEnd`

\[out\] 指標位於與規則運算式符合的字串的結尾處。

`ppszNext`

\[out\] 如果必要的話，指標位於下一個規則運算式搜尋應當發生的位置。

`pszReplace`

\[in\] 指定一個取代運算式。

`pszResult`

\[out\] 指定一個指標指向緩衝區，該緩衝區會接收依取代運算式為符合結果產生的字串。不包括 `pszText` 的其餘部分。如果沒有符合的結果，緩衝區不會變更。如果 `pszReplace` 為 NULL 或 `cchResult` 為 0，則不使用此欄位。

`cchResult`

\[in\] 指定以字元為單位的緩衝區 `pszResult` 大小，包括終止空字元。緩衝區必須足以容納整個字串和終止空字元。字串不會被截斷。

## 支援版本

支援 EmEditor 6.00 或之後的版本。但是， `pszReplace`、 `pszResult` 以及 `cchResult` 欄位是在 EmEditor 9.00 中新增的。
