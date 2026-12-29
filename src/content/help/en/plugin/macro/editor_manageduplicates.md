# Editor\_ManageDuplicates

Deletes or bookmarks duplicate lines. You can use this inline function or explicitly send
the [EE\_MANAGE\_DUPLICATES](../message/ee_manage_duplicates) message.

```cpp
HRESULT Editor_ManageDuplicates( HWND hwnd, UINT nFlags, int nNumOfColumns, int* anColumns, INT_PTR* pnFound, int nNumOfColumnsToCombine = 0, int* anColumnsToCombine = NULL, LPCWSTR pszInsert = NULL, UINT nCombineFlags = 0, LPCWSTR pszLocale = NULL );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`nFlags`

Specifies a combination of the following values.

| Value | Meaning |
| --- | --- |
| MANAGE\_DUPLICATES\_ADJACENT\_ONLY | Inspects only adjacent lines. This flag is useful if the document has been already sorted. |
| MANAGE\_DUPLICATES\_BOOKMARK | Bookmarks duplicate lines. If this flag is not specified, the message deletes the duplicate lines. |
| MANAGE\_DUPLICATES\_IGNORE\_CASE | Ignores case. |
| MANAGE\_DUPLICATES\_IGNORE\_EMPTY\_CELLS | Ignores all the empty cells when deleting or bookmarking duplicate lines in CSV documents. When multiple columns are specified, all cells in the specified columns must be empty in order to be ignored. Supported on Version 17.6 or later. |
| MANAGE\_DUPLICATES\_IGNORE\_EMPTY\_LINES | Ignores all the empty lines when deleting or bookmarking duplicate lines. |
| MANAGE\_DUPLICATES\_INCLUDE\_ALL | Deletes or bookmarks all lines of each duplicate. |
| MANAGE\_DUPLIDATES\_INSPECT\_SEL\_ONLY | Inspects only the selected strings when vertical selection or multiple selections exist. This constant is spelled MANAGE\_DUPLIDATES in plugin.h. Supported on Version 19.0 or later. |
| MANAGE\_DUPLICATES\_SELECTION\_ONLY | Inspects only the selected lines. |

`nNumOfColumns`

Specifies the number of columns specified in anColumns field. If this is zero, the whole lines are inspected.

`anColumns`

Specifies the array of zero-based indexes of columns to be inspected for duplicate lines. This field can be NULL if the `nNumOfColumns` parameter is 0.

`pnFound`

The function sets the number of the lines deleted or bookmarked (including lines already bookmarked). This parameter can be NULL. The variable is not changed if the function fails.

`nNumOfColumnsToCombine`

Specifies the number of columns specified in the `anColumnsToCombine` field.

`anColumnsToCombine`

Specifies the array of zero-based indexes of columns to be combined. This field can be NULL if the `nNumOfColumnsToCombine` field is 0. Columns are combined only when `nNumOfColumns` is greater than 0; otherwise `anColumnsToCombine`, `pszInsert`, `nCombineFlags`, and `pszLocale` are ignored.

`pszInsert`

Specifies the string to insert when combining vertical adjacent duplicate cells of the CSV document.

`nCombineFlags`

You can specify a combination of the following values. SORT\_ENABLED must be specified to sort strings, and combine with other flags to specify the sort behavior. SORT\_DELETE\_DUPLICATE must be specified to remove duplicate strings.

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
| SORT\_IPV4 | Sorts IPv4 addresses. Supported on Version 18.9 or later. |
| SORT\_IPV6 | Sorts IPv6 addresses. Supported on Version 18.9 or later. |
| SORT\_LENGTH | Sorts strings by the number of characters. |
| SORT\_LENGTH\_VIEW | Full width characters are treated as 2 characters when using Sort Shortest to Longest or Sort Longest to Shortest commands. |
| SORT\_NUM | Sorts numbers. |
| SORT\_GROUP\_IDENTICAL | Groups identical strings when sorted by occurrence. Must be specified with SORT\_OCCURRENCE. Supported on Version 19.8 or later. |
| SORT\_OCCURRENCE | Sorts by occurrence. |
| SORT\_RANDOM | Sorts randomly. |
| SORT\_REMOVE\_EMPTY | Removes empty strings. Supported on Version 20.0 or later. |
| SORT\_REVERSE | Sorts in reverse order. Supported on Version 19.0 or later. |
| SORT\_STABLE | Stable sort is used. The stable sort maintains the relative order of records. The stable sort is usually slower. |
| SORT\_STRINGSORT | Punctuation marks are treated the same as symbols. |
| SORT\_TEXT | Sorts text. |
| SORT\_WORDS | Sorts strings by the number of words. |

`pszLocale`

Specifies the locale used to sort. If this is empty, the locale specified in the Customize dialog box is used.

## Return Values

Returns the HRESULT value. A zero or positive value means success while a negative value means failure. The return value is S\_FALSE if nothing was changed, for example because the document is filtered. In Fast View mode, the return value is E\_NOTIMPL if MANAGE\_DUPLIDATES\_INSPECT\_SEL\_ONLY is specified, or if lines are to be deleted and editing is not enabled.

## Examples

The following example deletes the lines that are repeated.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	INT_PTR nFound = 0;
	Editor_ManageDuplicates( hwndView, 0, 0, NULL, &nFound );
	WCHAR sz[80];
	swprintf_s( sz, L"%Id lines were deleted.", nFound );
	Editor_SetStatusW( hwndView, sz );
}
```

The code replaces the functions with the same names in `MyPlugin.cpp` of [Your First Plug-in (Tutorial)](../tutorial/first_plugin).

## Version

Supported on EmEditor Professional Version 16.4 or later.
