# Editor\_SplitColumn

Splits specified columns of the current CSV document. You can use this inline function or explicitly send the [EE\_SPLIT\_COLUMN](../message/ee_split_column) message.

```cpp
HRESULT Editor_SplitColumn( HWND hwnd, UINT nType, UINT nFlags, int* anColumns, int nNumOfColumns, int nLimit, LPCWSTR pszSeparator, LPCWSTR pszLocale );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`nType`

You can specify one of the following values.

| Value | Meaning |
| --- | --- |
| COLUMN\_SPLIT\_TO\_COLUMNS | Splits specified columns by the separator and put them into the right columns. |
| COLUMN\_SPLIT\_TO\_LINES | Splits specified columns by the separator and put them into the lines beneath. |
| COLUMN\_SPLIT\_TO\_NONE | Does not split but sort or remove duplicate split strings in specified columns. SORT\_ENABLED or SORT\_DELETE\_DUPLICATE must be specified in `nFlags`. Otherwise, nothing is changed. Supported on Version 20.2 or later. |

`nFlags`

You can specify a combination of the following values. SORT\_ENABLED must be specified to sort split strings, and combine with other flags to specify the sort behavior. SORT\_DELETE\_DUPLICATE must be specified to remove duplicate split strings.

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
| SORT\_DELETE\_DUPLICATE | Removes duplicate split strings. |
| SORT\_DIGITSASNUMBERS | Digits are sorted as numbers even when sorted by alphabetical order. |
| SORT\_ENABLED | Sorts split strings. |
| SORT\_IGNORE\_PREFIX | Leading non-numeric characters are ignored when using Sort Smallest to Largest or Sort Largest to Smallest commands. |
| SORT\_IPV4 | Sorts IPv4 addresses. |
| SORT\_IPV6 | Sorts IPv6 addresses. |
| SORT\_LENGTH | Sorts strings by the number of characters. |
| SORT\_LENGTH\_VIEW | Full width characters are treated as 2 characters when using Sort Shortest to Longest or Sort Longest to Shortest commands. |
| SORT\_NUM | Sorts numbers. |
| SORT\_GROUP\_IDENTICAL | Groups identical strings when sorted by occurrence. Must be specified with SORT\_OCCURRENCE. |
| SORT\_OCCURRENCE | Sorts by occurrence. |
| SORT\_RANDOM | Sorts randomly. |
| SORT\_REVERSE | Sorts in reverse order. |
| SORT\_STABLE | Stable sort is used. The stable sort maintains the relative order of records. The stable sort is usually slower. |
| SORT\_STRINGSORT | Punctuation marks are treated the same as symbols. |
| SORT\_TEXT | Sorts text. |
| SORT\_WORDS | Sorts strings by the number of words. |
| SPLIT\_DONT\_DISCARD\_EXTRA | Does not discard extra split strings when `nLimit` is not 0. Supported on Version 22.1 or later. |

`anColumns`

Specifies the array of integers containing zero-based column indexes in ascending order.

`nNumOfColumns`

Specifies the number of columns specified in `anColumns`.

`nLimit`

Specifies the maximum number of splits per cell. If 0 is specified, the number of splits is not limited.

`pszSeparator`

Specifies a string as a separator when splitting columns. This string cannot be empty.

`pszLocale`

Specifies the locale used to sort. If this is empty, the locale specified in the Customize dialog box is used.

## Return Values

The return value is a negative value if it fails.

In Fast View mode, the return value is E\_NOTIMPL unless editing is enabled.

## Examples

The following example splits the first column of a CSV document at the spaces into several columns. Column numbers begin at 0.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	int aColumns[] = { 0 };
	Editor_SplitColumn( hwndView, COLUMN_SPLIT_TO_COLUMNS, 0, aColumns, _countof( aColumns ), 0, L" ", L"" );
}
```

The code replaces the functions with the same names in `MyPlugin.cpp` of [Your First Plug-in (Tutorial)](../tutorial/first_plugin).

## Version

Supported on Version 19.9 or later.
