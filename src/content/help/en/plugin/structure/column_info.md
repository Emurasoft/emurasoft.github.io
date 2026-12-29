# COLUMN\_INFO

Used by the [SORT\_INFO structure](sort_info).

```cpp
typedef struct _COLUMN_INFO {
	int iCol;
	UINT nFlags;
} COLUMN_INFO;
```

## Fields

`iCol`

Specifies the zero-based index of the column to be sorted, or -1 to sort by the whole lines. If SORT\_COLUMNS is specified in the `nFlags` field of the [SORT\_INFO structure](sort_info), this field specifies the zero-based logical line number whose cells are used to sort the columns.

`nFlags`

Specifies a combination of the following values.

| Value | Meaning |
| --- | --- |
| SORT\_ASCEND | Sorts in ascending order. |
| SORT\_DESCEND | Sorts in descending order. |
| SORT\_DATE | Sorts date and time. |
| SORT\_DELETE\_DUPLICATE | Deletes duplicate lines instead of sorting the lines. |
| SORT\_IPV4 | Sorts IPv4 addresses. Supported on Version 18.9 or later. |
| SORT\_IPV6 | Sorts IPv6 addresses. Supported on Version 18.9 or later. |
| SORT\_LENGTH | Sorts text by length. |
| SORT\_NUM | Sorts numbers. |
| SORT\_OCCURRENCE | Sorts by occurrence. |
| SORT\_RANDOM | Sorts randomly. |
| SORT\_REVERSE | Sorts in reverse order. Supported on Version 19.0 or later. |
| SORT\_SIMILARITY | Sorts by similarity to the current line. Supported on Version 25.3 or later. |
| SORT\_TEXT | Sorts text in alphabetical order. |
| SORT\_WORDS | Sorts text by the number of words. |

Only one of the sort types (SORT\_TEXT, SORT\_NUM, SORT\_DATE, SORT\_LENGTH, SORT\_WORDS, SORT\_OCCURRENCE, SORT\_RANDOM, SORT\_REVERSE, SORT\_SIMILARITY, SORT\_IPV4, and SORT\_IPV6) can be specified.

## Version

Supported on EmEditor Professional Version 16.4 or later.
