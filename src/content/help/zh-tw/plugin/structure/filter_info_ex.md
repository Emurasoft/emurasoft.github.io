# FILTER\_INFO\_EX

用於 [EE\_FILTER](../message/ee_filter) 和 [EE\_GET\_FILTER](../message/ee_get_filter) 訊息。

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

## 欄位

`cbSize`

指定這個結構的大小，sizeof( FILTER\_INFO\_EX )。

`flags`

指定一個下列值的組合。

| 值 | 含義 |
| --- | --- |
| FLAG\_FIND\_BOOKMARKED\_ONLY | 僅符合書籤行。此旗標不能與 FLAG\_FIND\_UNBOOKMARKED\_ONLY 合用。 |
| FLAG\_FIND\_CASE | 大小寫需符合。 |
| FLAG\_FIND\_CONTINUE | 指定下次呼叫的 EE\_FILTER 訊息不會清除篩選記錄。在呼叫這個訊息之後，這個篩選不會被馬上應用。您可以在您要進行多個級別的篩選時，使用這個旗標。它與 FLAG\_FIND\_KEEP\_PREVIOUS 旗標類似，但由於實際的篩選不會在每次呼叫訊息時被應用，有多個篩選級別時，這個方法的速度更快。 |
| FLAG\_FIND\_CR\_LF | 符合換行符號為「CR + LF」的行。此旗標必須與 FLAG\_FIND\_MATCH\_NL 結合使用。 |
| FLAG\_FIND\_CR\_ONLY | 符合換行符號為「僅 CR」的行。此旗標必須與 FLAG\_FIND\_MATCH\_NL 結合使用。 |
| FLAG\_FIND\_ESCAPE | 使用逸出序列。 |
| FLAG\_FIND\_FUZZY | 使用模糊比對。支援 22.0 或之後的版本。 |
| FLAG\_FIND\_KEEP\_PREVIOUS | 指定 EE\_FILTER 訊息不會在應用新篩選前清除已存在的篩選記錄。您可以在您要進行多個級別的篩選時，使用這個旗標。 |
| FLAG\_FIND\_LOGICAL\_OR | 指定一個邏輯或運算 (logical OR) 到之前的層級上在多層級篩選的情況下。 |
| FLAG\_FIND\_LF\_ONLY | 符合換行符號為「僅 LF」的行。此旗標必須與 FLAG\_FIND\_MATCH\_NL 結合使用。 |
| FLAG\_FIND\_LINK\_FILE | 指定 `pszFilter` 是連結檔案的檔案路徑，該連結檔案包含多個由換行符分隔的搜尋字串。如果一行中包含 Tab，則搜尋字串是第一個不包含 Tab的字串。 `pszFilter` 可以是相對於 EmEditor 安裝路徑的路徑。它可以包含環境變數，例如 %USERPROFILE%。支援 21.6 或之後的版本。 |
| FLAG\_FIND\_MATCH\_NL | 符合指定的換行符號。此旗標應與 FLAG\_FIND\_CR\_ONLY，FLAG\_FIND\_CR\_LF，FLAG\_FIND\_LF\_ONLY，和/或 FLAG\_FIND\_NL\_OTHERS 結合使用。 |
| FLAG\_FIND\_NEGATIVE | 排除與指定字串符合的行。 |
| FLAG\_FIND\_NL\_OTHERS | 符合沒有換行符號的行。這些行包括檔案的最後一行以及非常長、不含換行符號而繼續到下一行的行。此旗標必須與 FLAG\_FIND\_MATCH\_NL 結合使用。 |
| FLAG\_FIND\_NUMBER\_RANGE | 符合數字範圍。此旗標不能與 FLAG\_FIND\_ESCAPE 或 FLAG\_FIND\_REG\_EXP 合用。 |
| FLAG\_FIND\_ONLY\_WORD | 整個單字需符合。 |
| FLAG\_FIND\_REG\_EXP | 使用一個規則運算式。 |
| FLAG\_FIND\_REMOVE\_LAST | 刪除前一次新增的篩選級別。 |
| FLAG\_FIND\_UNBOOKMARKED\_ONLY | 僅符合不是書籤行的行。此旗標不能與 FLAG\_FIND\_BOOKMARKED\_ONLY 合用。 |
| FLAG\_FIND\_WHOLE\_STRING | 符合整個字串。 |
| FLAG\_FILTER\_BEGIN | 指定一個開始篩選。此旗標不能與 FLAG\_FILTER\_END 合用。支援 20.1 或之後的版本。 |
| FLAG\_FILTER\_END | 指定一個結束篩選。此旗標不能與 FLAG\_FILTER\_BEGIN 合用。支援 20.1 或之後的版本。 |

`iColumn`

指定您想要搜尋的文字的欄索引，從零開始。如果您想要搜尋整行，請指定 -1。如果您想要用字元數將文字的開始和結束位置指定為 `xBegin` 和 `xEnd`，請指定 -2。

`pszFilter`

指定一個要搜尋的字串。

`xBegin`

指定您想要在每一行中搜尋的文字的第一個字元的索引（用邏輯字元數），從零開始；如果您想要搜尋行的最後幾個字元，請指定 -1，並以 `xEnd` 指定字元數。要使這個欄位有效，`iColumn` 值必須是 -2。

`xEnd`

指定您想要在每一行中搜尋的文字之後的字元的索引（用邏輯字元數），從零開始；如果您想要搜尋行中所有剩下的文字，請指定 -1。要使這個欄位有效，`iColumn` 值必須是 -2。

`cchFilter`

為要檢索的字串，用字元數指定緩衝區大小。緩衝區必須足以容納整個字串和終止空字元。字串不會被截斷。

`nVisibleLinesAbove`

指定要在符合的行上方顯示的額外的可見行數，範圍為 0 到 20。如果指定了 -1，則使用先前使用的值。EE\_GET\_FILTER 訊息不會設定此欄位。請改用指定了 EI\_GET\_FILTER\_VISIBLE\_LINES\_ABOVE 的 EE\_INFO 訊息。

`nVisibleLinesBelow`

指定要在符合的行下方顯示的額外的可見行數，範圍為 0 到 20。如果指定了 -1，則使用先前使用的值。EE\_GET\_FILTER 訊息不會設定此欄位。請改用指定了 EI\_GET\_FILTER\_VISIBLE\_LINES\_BELOW 的 EE\_INFO 訊息。

## 版本

支援 EmEditor Professional 16.0 或之後的版本。
