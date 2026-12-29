# PIVOT\_TABLE\_INFO

Used by
[EE\_PIVOT\_TABLE](../message/ee_pivot_table) message.

```cpp
typedef struct _PIVOT_TABLE_INFO {
	UINT cbSize;
	int iRow;
	int iColumn;
	int iValue;
	UINT nFlags;
	UINT nSortRow;
	UINT nSortColumn;
	int nDecimalPlaces;
	LPCWSTR pszLocale;
	LPCWSTR pszTotalRowLabel;
	LPCWSTR pszTotalColLabel;
} PIVOT_TABLE_INFO;
```

## Fields

`cbSize`

Specifies sizeof( PIVOT\_TABLE\_INFO ).

`iRow`

Specifies the index of the column of the CSV document to be extended to the rows in a new pivot table. The first column is 0.

`iColumn`

Specifies the index of the column of the CSV document to be extended to the columns in a new pivot table. The first column is 0. If this is -1, the pivot table has only one column of values.

`iValue`

Specifies the index of the column of the CSV document to be extended to the values in a new pivot table. The first column is 0. If this is -1, the column specified by `iColumn` is used. `iColumn` and `iValue` cannot both be -1.

`nFlags`

Specifies a combination of the following values.

| Value | Meaning |
| --- | --- |
| PIVOT\_TYPE\_COUNT | The number of values. |
| PIVOT\_TYPE\_SUM | The sum of the values. |
| PIVOT\_TYPE\_AVERAGE | The average of the values. |
| PIVOT\_TYPE\_MAX | The largest value. |
| PIVOT\_TYPE\_MIN | The smallest value. |
| PIVOT\_FLAG\_TOTAL\_ROW | Adds a column with the total of each row. This flag is ignored if `iColumn` is -1. |
| PIVOT\_FLAG\_TOTAL\_COL | Adds a line with the total of each column. |

`nSortRow`

Specifies a combination of sort flags to be applied to the row. If this is 0, no sort will be performed.

| Value | Meaning |
| --- | --- |
| NORM\_IGNORECASE | Case is ignored. |
| NORM\_IGNOREKANATYPE | Hiragana and Katakana characters compare as equal. |
| NORM\_IGNORENONSPACE | Nonspacing characters are ignored. |
| NORM\_IGNORESYMBOLS | Symbols are ignored. |
| NORM\_IGNOREWIDTH | The difference between half-width and full-width characters is ignored. |
| SORT\_ASCEND | Sorts in ascending order. If this flag is not specified, the sort is in descending order. |
| SORT\_BINARY\_COMPARISON | Fast binary comparison is used to sort. The locale information is ignored. |
| SORT\_DATE | Sorts date and time. |
| SORT\_DESCEND | Sorts in descending order. |
| SORT\_DIGITSASNUMBERS | Digits are sorted as numbers even when sorted by alphabetical order. |
| SORT\_ENABLED | Enables sorting. If this flag is not specified, no sort is performed. |
| SORT\_IGNORE\_PREFIX | Leading non-numeric characters are ignored when using Sort Smallest to Largest or Sort Largest to Smallest commands. |
| SORT\_IPV4 | Sorts IPv4 addresses. |
| SORT\_IPV6 | Sorts IPv6 addresses. |
| SORT\_LENGTH | Sorts strings by the number of characters. |
| SORT\_LENGTH\_VIEW | Full width characters are treated as 2 characters when using Sort Shortest to Longest or Sort Longest to Shortest commands. |
| SORT\_NUM | Sorts numbers. In Version 26.5.3 and earlier, this value returns E\_INVALIDARG. Use SORT\_TEXT with SORT\_DIGITSASNUMBERS instead. |
| SORT\_GROUP\_IDENTICAL | Groups identical strings when sorted by occurrence. Must be specified with SORT\_OCCURRENCE. |
| SORT\_OCCURRENCE | Sorts by occurrence. |
| SORT\_STABLE | Stable sort is used. The stable sort maintains the relative order of records. The stable sort is usually slower. |
| SORT\_STRINGSORT | Punctuation marks are treated the same as symbols. |
| SORT\_TEXT | Sorts text. |
| SORT\_WORDS | Sorts strings by the number of words. |

`nSortColumn`

Specifies a combination of sort flags to be applied to the column. If this is 0, no sort will be performed. The flags are the same as the `nSortRow` parameter.

`nDecimalPlaces`

Specifies the decimal places of the values. If this is 0, all values are read as integers, and the digits after the decimal point of each cell are ignored. PIVOT\_TYPE\_COUNT does not use this value.

`pszLocale`

Specifies the locale used for sorting, for example: "en-US". If this is empty or omitted, the locale specified in the **Sort** page of the **Customize** dialog box is used.

`pszTotalRowLabel`

Specifies the heading label for the total row values. This parameter is used only if PIVOT\_FLAG\_TOTAL\_ROW is specified in the `nFlags` parameter. The label must be shorter than MAX\_TOTAL\_LABEL (80) characters.

`pszTotalColLabel`

Specifies the heading label for the total column values. This parameter is used only if PIVOT\_FLAG\_TOTAL\_COL is specified in the `nFlags` parameter. The label must be shorter than MAX\_TOTAL\_LABEL (80) characters.

## Version

Supported on Version 21.4 or later.
