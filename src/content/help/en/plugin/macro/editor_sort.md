# Editor\_Sort

Sorts the document. You can use this inline function or explicitly send
the [EE\_SORT](../message/ee_sort) message.

```cpp
HRESULT Editor_Sort( HWND hwnd, UINT nFlags, LPCWSTR pszLocale, int nNumOfColumns, COLUMN_INFO* anColumns, BOOL* pbModified );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`nFlags`

Specifies a combination of the following values.

| Value | Meaning |
| --- | --- |
| NORM\_IGNORECASE | Case is ignored. |
| NORM\_IGNOREKANATYPE | Hiragana and Katakana characters compare as equal. |
| NORM\_IGNORENONSPACE | Nonspacing characters are ignored. |
| NORM\_IGNORESYMBOLS | Symbols are ignored. |
| NORM\_IGNOREWIDTH | The difference between half-width and full-width characters is ignored. |
| SORT\_ASCEND | Sorts in ascending order. If this flag is not specified, the sort is in descending order. |
| SORT\_BINARY\_COMPARISON | Fast binary comparison is used to sort. The locale information is ignored. |
| SORT\_COLUMNS | Sorts columns. If this is not specified the message sorts lines. Supported on Version 22.1 or later. |
| SORT\_DATE | Sorts date and time. |
| SORT\_DELETE\_DUPLICATE | Removes columns with the same cell at the specified line if SORT\_COLUMNS is also specified. |
| SORT\_DIGITSASNUMBERS | Digits are sorted as numbers even when sorted by alphabetical order. |
| SORT\_DIGIT\_GROUPING | Allows digit grouping in numbers. Supported on Version 22.3 or later. |
| SORT\_IGNORE\_PREFIX | Leading non-numeric characters are ignored when using Sort Smallest to Largest or Sort Largest to Smallest commands. |
| SORT\_INSPECT\_NOT\_SEL\_ONLY | Inspects the whole lines even when vertical selection or multiple selections exist. This has the same value as SORT\_REMOVE\_EMPTY; when SORT\_COLUMNS is specified, the value is read as SORT\_REMOVE\_EMPTY. Supported on Version 19.0 or later. |
| SORT\_IPV4 | Sorts IPv4 addresses. Supported on Version 18.9 or later. |
| SORT\_IPV6 | Sorts IPv6 addresses. Supported on Version 18.9 or later. |
| SORT\_LENGTH | Sorts strings by the number of characters. |
| SORT\_LENGTH\_VIEW | Full width characters are treated as 2 characters when using Sort Shortest to Longest or Sort Longest to Shortest commands. |
| SORT\_MOVE\_CURSOR | The cursor moves to the correct position when sorting. Supported on Version 26.1 or later. |
| SORT\_NUM | Sorts numbers. |
| SORT\_GROUP\_IDENTICAL | Groups identical strings when sorted by occurrence. Must be specified with SORT\_OCCURRENCE. Supported on Version 19.8 or later. |
| SORT\_OCCURRENCE | Sorts by occurrence. |
| SORT\_RANDOM | Sorts randomly. |
| SORT\_REMOVE\_EMPTY | Removes columns with an empty cell at the specified line if SORT\_COLUMNS is also specified. This has the same value as SORT\_INSPECT\_NOT\_SEL\_ONLY. Supported on Version 20.0 or later. In Version 26.5.3 and earlier, only the first column with an empty cell is removed. |
| SORT\_REVERSE | Sorts in reverse order. Supported on Version 19.0 or later. |
| SORT\_SIMILARITY | Sorts by similarity to the current line. Supported on Version 25.3 or later. |
| SORT\_SELECTION\_ONLY | Inspects only the selected lines. |
| SORT\_STABLE | Stable sort is used. The stable sort maintains the relative order of records. The stable sort is usually slower. |
| SORT\_STRINGSORT | Punctuation marks are treated the same as symbols. |
| SORT\_TEXT | Sorts text. |
| SORT\_UNQUOTE\_CELLS | Compares unquoted strings in cells of CSV documents. For instance, when a cell strings is _"a""b"_, the actual string to compare will be _a"b_. Supported on Version 17.6 or later. |
| SORT\_WORDS | Sorts strings by the number of words. |

If SORT\_COLUMNS is not specified, only SORT\_SELECTION\_ONLY and the comparison options (NORM\_IGNORECASE, NORM\_IGNOREKANATYPE, NORM\_IGNORENONSPACE, NORM\_IGNORESYMBOLS, NORM\_IGNOREWIDTH, SORT\_BINARY\_COMPARISON, SORT\_DIGITSASNUMBERS, SORT\_DIGIT\_GROUPING, SORT\_GROUP\_IDENTICAL, SORT\_IGNORE\_PREFIX, SORT\_INSPECT\_NOT\_SEL\_ONLY, SORT\_LENGTH\_VIEW, SORT\_MOVE\_CURSOR, SORT\_STABLE, SORT\_STRINGSORT, SORT\_UNQUOTE\_CELLS) are read from this parameter, and they apply to every column. The sort type (SORT\_TEXT, SORT\_NUM, SORT\_DATE, SORT\_LENGTH, SORT\_WORDS, SORT\_OCCURRENCE, SORT\_RANDOM, SORT\_REVERSE, SORT\_SIMILARITY, SORT\_IPV4, or SORT\_IPV6), SORT\_ASCEND, and SORT\_DELETE\_DUPLICATE must be specified in the `nFlags` member of each [COLUMN\_INFO structure](../structure/column_info). If SORT\_COLUMNS is specified, `nNumOfColumns` must be 1, and this parameter is combined with the `nFlags` member of the COLUMN\_INFO structure.

`pszLocale`

Specifies the locale used to sort. If this is empty, the locale specified in the Customize dialog box is used.

`pbModified`

Pointer to a variable that will be set to TRUE if the document is modified while the message is processed, otherwise it will be set to FALSE. This parameter can be NULL. The variable is not changed if the function fails.

`nNumOfColumns`

Specifies the number of columns specified in the `anColumns` field.

`anColumns`

Specifies an array of [COLUMN\_INFO structures](../structure/column_info) each of which contains the column to be sorted and the flag to be used. This field cannot be NULL.

## Return Values

Returns S\_OK if the lines or columns were sorted, or S\_FALSE if nothing was sorted, for example because the document is filtered. A negative value means failure. The return value is E\_NO\_SELECTION if SORT\_SELECTION\_ONLY is specified and nothing is selected, and E\_INVALIDARG if `nNumOfColumns` is 0, or if a column is specified in a document that is not a CSV document. In Fast View mode, the return value is E\_NOTIMPL unless editing is enabled.

## Examples

The following example sorts a CSV document by the second column as numbers, from the largest to the smallest. The headings are not sorted.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	COLUMN_INFO ci = { 0 };
	ci.iCol = 1;            // the second column
	ci.nFlags = SORT_NUM;   // add SORT_ASCEND to sort from the smallest to the largest
	Editor_Sort( hwndView, SORT_STABLE, L"", 1, &ci, NULL );
}
```

The code replaces the functions with the same names in `MyPlugin.cpp` of [Your First Plug-in (Tutorial)](../tutorial/first_plugin).

## Version

Supported on EmEditor Professional Version 16.4 or later.
