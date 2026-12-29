# FILTER\_INFO

用於 [EE\_FILTER](../message/ee_filter) 訊息。此結構已過時。新的外掛程式應使用 [FILTER\_INFO\_EX 結構](filter_info_ex)。

```cpp
typedef struct _FILTER_INFO {
	UINT cbSize;
	UINT flags;
	int iColumn;
	LPCWSTR pszFilter;
	INT_PTR xBegin;
	INT_PTR xEnd;
} FILTER_INFO;
```

## 欄位

`cbSize`

指定這個結構的大小，sizeof( FILTER\_INFO )。

`flags`

從如下值中指定一個組合。

| 值 | 含義 |
| --- | --- |
| FLAG\_FIND\_CASE | 大小寫需符合。 |
| FLAG\_FIND\_CONTINUE | 指定下次呼叫的 EE\_FILTER 訊息不會清除篩選記錄。在呼叫這個訊息之後，這個篩選不會被馬上應用。您可以在您要進行多個級別的篩選時，使用這個旗標。它與 FLAG\_FIND\_KEEP\_PREVIOUS 旗標類似，但由於實際的篩選不會在每次呼叫訊息時被應用，有多個篩選級別時，這個方法的速度更快。 |
| FLAG\_FIND\_ESCAPE | 使用逸出序列。 |
| FLAG\_FIND\_KEEP\_PREVIOUS | 指定 EE\_FILTER 訊息不會在應用新篩選前清除已存在的篩選記錄。您可以在您要進行多個級別的篩選時，使用這個旗標。 |
| FLAG\_FIND\_LOGICAL\_OR | 指定一個運算邏輯分離 (logical OR) 到之前的層級上在多層級篩選的情況下。支援 15.0 或之後的版本。 |
| FLAG\_FIND\_NEGATIVE | 排除與指定字串符合的行。 |
| FLAG\_FIND\_ONLY\_WORD | 整個單字需符合。 |
| FLAG\_FIND\_REG\_EXP | 使用一個規則運算式。 |
| FLAG\_FIND\_REMOVE\_LAST | 移除最後新增的篩選層級。支援 14.8 或之後的版本。 |

`iColumn`

指定您想要搜尋的文字的欄索引，從零開始。如果您想要搜尋整行，請指定 -1。如果您想要用字元數將文字的開始和結束位置指定為 `xBegin` 和 `xEnd`，請指定 -2。

`pszFilter`

指定一個要搜尋的字串。

`xBegin`

指定您想要在每一行中搜尋的文字的第一個字元的索引（用邏輯字元數），從零開始；如果您想要搜尋行的最後幾個字元，請指定 -1，並以 `xEnd` 指定字元數。要使這個欄位有效，`iColumn` 值必須是 -2。

`xEnd`

指定您想要在每一行中搜尋的文字之後的字元的索引（用邏輯字元數），從零開始；如果您想要搜尋行中所有剩下的文字，請指定 -1。要使這個欄位有效，`iColumn` 值必須是 -2。

## 版本

支援 EmEditor Professional 14.7 或之後的版本。
