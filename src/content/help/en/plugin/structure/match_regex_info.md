# MATCH\_REGEX\_INFO

Used by [Editor\_MatchRegex inline function](../macro/editor_matchregex) ( [EE\_MATCH\_REGEX message](../message/ee_match_regex)). This structure is obsolete. Newer plug-ins should use the [MATCH\_REGEX\_INFO\_EX structure](match_regex_info_ex) instead.

```cpp
typedef struct _MATCH_REGEX_INFO {
	size_t cbSize; // sizeof( MATCH_REGEX_INFO )
	UINT nFlags;
	LPCWSTR pszRegex;
	LPCWSTR pszText;
	LPCWSTR pszReplace;
	LPWSTR pszResult;
	UINT cchResult;
} MATCH_REGEX_INFO;
```

## Members

`cbSize`

\[in\] Size of this data structure, in bytes. Set this member to sizeof( MATCH\_REGEX\_INFO ) before sending the EE\_MATCH\_REGEX message.

`nFlags`

\[in\] Specifies a combination of the following values.

| Value | Meaning |
| --- | --- |
| FLAG\_FIND\_CASE | Matches cases. |

`pszRegex`

\[in\] Specifies a regular expression to search for.

`pszText`

\[in\] Specifies a string to search.

`pszReplace`

\[in\] Specifies a replace expression.

`pszResult`

\[out\] Specifies a pointer to the buffer to receive the replaced string.

`cchResult`

\[in\] Specifies the size of the buffer in characters.

## Version

Supported on Version 6.00 or later. However, the `pszReplace`, `pszResult`, and `cchResult` fields were added in Version 9.00.
