# Editor\_EditColumn

Moves, copies, deletes, combines, or selects specified columns of the current CSV document. You can use this inline function or explicitly send the [EE\_EDIT\_COLUMN](../message/ee_edit_column) message.

```cpp
HRESULT Editor_EditColumn( HWND hwnd, UINT nFlags, int iColumnFrom1, int iColumnFrom2, int iColumnTo, LPCWSTR pszInsert, UINT nCombineFlags = 0, LPCWSTR pszLocale = NULL );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`nFlags`

You can specify one of the following values.

| Value | Meaning |
| --- | --- |
| COLUMN\_MOVE | Moves columns from `iColumnFrom1` through `iColumnFrom2` before `iColumnTo`. |
| COLUMN\_COPY | Copies columns from `iColumnFrom1` through `iColumnFrom2` before `iColumnTo`. |
| COLUMN\_CONCAT | Concatenates columns from `iColumnFrom1` through `iColumnFrom2`, optionally using `pszInsert` as a separator. |
| COLUMN\_COALESCE | Combines columns from `iColumnFrom1` through `iColumnFrom2` into one column using the first non-empty value. |
| COLUMN\_DELETE | Deletes columns from `iColumnFrom1` through `iColumnFrom2`. Supported on Version 21.0 or later. |
| COLUMN\_SELECT | Selects columns from `iColumnFrom1` through `iColumnFrom2`. Supported on Version 21.0 or later. |
| COLUMN\_SELECT\_NO\_HEADINGS | Selects columns from `iColumnFrom1` through `iColumnFrom2`, excluding headings. Supported on Version 21.0 or later. |

`iColumnFrom1`

Specifies the first column to apply the message. Column indexes of this function are one-based.

`iColumnFrom2`

Specifies the last column to apply the message.

`iColumnTo`

Specifies the column to move or copy the columns before if COLUMN\_MOVE or COLUMN\_COPY is specified. This field is used only when COLUMN\_MOVE or COLUMN\_COPY is specified. To move or copy the columns after the last column, specify the number of columns + 1.

`pszInsert`

Specifies a string as a separator when concatenating columns. This field is used only when COLUMN\_CONCAT is specified.

`nCombineFlags`

You can specify a combination of the following values. SORT\_ENABLED must be specified to sort strings, and combine with other flags to specify the sort behavior. SORT\_DELETE\_DUPLICATE must be specified to remove duplicate strings. This parameter is used only if COLUMN\_CONCAT is specified in the `nFlags` parameter. This parameter can be omitted.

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
| SORT\_DELETE\_DUPLICATE | Removes duplicate strings. |
| SORT\_DIGITSASNUMBERS | Digits are sorted as numbers even when sorted by alphabetical order. |
| SORT\_ENABLED | Sorts the strings. |
| SORT\_IGNORE\_PREFIX | Leading non-numeric characters are ignored when using Sort Smallest to Largest or Sort Largest to Smallest commands. |
| SORT\_IPV4 | Sorts IPv4 addresses. |
| SORT\_IPV6 | Sorts IPv6 addresses. |
| SORT\_LENGTH | Sorts strings by the number of characters. |
| SORT\_LENGTH\_VIEW | Full width characters are treated as 2 characters when using Sort Shortest to Longest or Sort Longest to Shortest commands. |
| SORT\_NUM | Sorts numbers. |
| SORT\_GROUP\_IDENTICAL | Groups identical strings when sorted by occurrence. Must be specified with SORT\_OCCURRENCE. Supported on Version 19.8 or later. |
| SORT\_OCCURRENCE | Sorts by occurrence. |
| SORT\_RANDOM | Sorts randomly. |
| SORT\_REMOVE\_EMPTY | Removes empty strings. Supported on Version 20.0 or later. |
| SORT\_REVERSE | Sorts in reverse order. |
| SORT\_STABLE | Stable sort is used. The stable sort maintains the relative order of records. The stable sort is usually slower. |
| SORT\_STRINGSORT | Punctuation marks are treated the same as symbols. |
| SORT\_TEXT | Sorts text. |
| SORT\_WORDS | Sorts strings by the number of words. |

`pszLocale`

Specifies the locale used to sort. If this is empty or omitted, the locale specified in the Customize dialog box is used.

## Return Values

The return value is an HRESULT: S\_OK (0) if the message succeeds, S\_FALSE (1) if the columns were not moved or copied (for example, `iColumnTo` is inside the range), or an error value if it fails.

In Fast View mode, the return value is E\_NOTIMPL unless editing is enabled or the action selects columns.

## Examples

The following example moves the third column of a CSV document before the first column. Unlike most other functions, column numbers begin at 1.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_EditColumn( hwndView, COLUMN_MOVE, 3, 3, 1, NULL );
}
```

The code replaces the functions with the same names in `MyPlugin.cpp` of [Your First Plug-in (Tutorial)](../tutorial/first_plugin).

## Version

Supported on Version 19.7 or later.
