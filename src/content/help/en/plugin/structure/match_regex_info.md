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

Initialize the structure with zeros before you set its members, for example with `= { 0 }`. The unused bytes after this field must be 0.

`pszRegex`

\[in\] Specifies a regular expression that the whole string must match.

`pszText`

\[in\] Specifies a string to compare with the regular expression.

`pszReplace`

\[in\] Specifies a replace expression.

`pszResult`

\[out\] Specifies a pointer to the buffer to receive the string made from the replace expression for the match. The rest of `pszText` is not included. The buffer is not changed if there is no match. This field is not used if `pszReplace` is NULL or `cchResult` is 0.

`cchResult`

\[in\] Specifies the size of the buffer in characters. The buffer must be large enough for the whole string and the terminating null character. The string is not truncated.

## Version

Supported on Version 6.00 or later. However, the `pszReplace`, `pszResult`, and `cchResult` fields were added in Version 9.00.
