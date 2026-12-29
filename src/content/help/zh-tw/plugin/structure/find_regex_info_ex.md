# FIND\_REGEX\_INFO\_EX

用於 [Editor\_FindRegex 內嵌函式](../macro/editor_findregex) ( [EE\_FIND\_REGEX 訊息](../message/ee_find_regex))中。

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

## 成員

`cbSize`

\[in\] 以位元組為單位的資料結構大小。在傳送 EE\_FIND\_REGEX 訊息之前，把這個成員設為 sizeof( FIND\_REGEX\_INFO\_EX )。

`nFlags`

\[in\] 指定一個下列值的組合。

| 值 | 含義 |
| --- | --- |
| FLAG\_FIND\_CASE | 區分大小寫。 |
| FLAG\_FIND\_FUZZY | 此特殊旗標使用模糊比對，並停用規則運算式。您不能將模糊比對與規則運算式結合使用。不能與 FLAG\_FIND\_REGEX\_BOOST，FLAG\_FIND\_REGEX\_ONIGMO，FLAG\_FIND\_REGEX\_ONIGMO\_PERL，或 FLAG\_FIND\_SEPARATE\_CRLF 合用。支援 22.0 或之後的版本。 |
| FLAG\_FIND\_ONLY\_WORD | 僅搜尋單字。 |
| FLAG\_FIND\_REGEX\_BOOST | 把 Boost.Regex 作為規則運算式引擎。 |
| FLAG\_FIND\_REGEX\_ONIGMO | 把 Onigmo 作為規則運算式引擎，Ruby 語法。 |
| FLAG\_FIND\_REGEX\_ONIGMO\_PERL | 使用 Onigmo 作為規則運算式引擎，Perl 語法。支援 24.4 或之後的版本。 |
| FLAG\_FIND\_SEPARATE\_CRLF | 區分 CR 和 LF 。 |

`pszRegex`

\[in\] 指定要搜尋的規則運算式。

`pszText`

\[in\] 指定要搜尋的字串。

`ppszStart`

\[out\] 指標位於與規則運算式符合的字串的開始處。如果指定了 FLAG\_FIND\_FUZZY，則不會設定此指標。請改用 BackRef\[0\]。

`ppszEnd`

\[out\] 指標位於與規則運算式符合的字串的結尾處。如果指定了 FLAG\_FIND\_FUZZY，則不會設定此指標。請改用 BackRef\[0\]。

`ppszNext`

\[out\] 如果必要的話，指標位於下一個規則運算式搜尋應當發生的位置。

`pszReplace`

\[in\] 指定一個取代運算式。

`pszResult`

\[out\] 指定一個指標指向緩衝區，該緩衝區會接收依取代運算式為符合結果產生的字串。不包括 `pszText` 的其餘部分。如果沒有符合的結果，緩衝區不會變更。如果 `pszReplace` 為 NULL 或 `cchResult` 為 0，則不使用此欄位。

`cchResult`

\[in\] 指定以字元為單位的緩衝區大小。緩衝區必須足以容納整個字串和終止空字元。字串不會被截斷。

`pszStartAt`

\[in\] 指定搜尋開始的起始位置。如果這個值是 NULL，搜尋從字串起始處開始 (pszText)。

`nBackRefResult`

\[out\] 返回儲存在 `BackRef` 欄位的元素數目，包括代表整個符合結果的 BackRef\[0\]。如果某個群組沒有參與比對，則不會返回該群組及其後的群組。只有在找到字串時才會設定此欄位。

`nBackRefBuf`

\[in\] 指定要在 `BackRef` 欄位中接收的元素數目上限，最多為 MAX\_BACK\_REF；如果您不需要接收反向參考，則指定 0。

`BackRef`

\[out\] 返回反向參考。例如，BackRef\[0\] = \\0, BackRef\[1\] = \\1, BackRef\[2\] = \\2, ..., BackRef\[1000\] = \\k<1000>。每個元素是一個 BACK\_REF 結構。

```cpp
typedef struct _BACK_REF {
	UINT cchBegin;
	UINT cchEnd;
} BACK_REF;
```

`cchBegin` 是反向參考開始處距 `pszText` 開頭的偏移量 (以字元為單位)，`cchEnd` 是其結束處的偏移量。

## 版本

支援 Version 15.7 或之後的版本。`pszStartAt`、`nBackRefResult`、`nBackRefBuf` 和 `BackRef` 欄位是在 15.9 中新增的。
