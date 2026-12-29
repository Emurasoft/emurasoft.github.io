# FIND\_REGEX\_INFO

Used by [Editor\_FindRegex inline function](../macro/editor_findregex) ( [EE\_FIND\_REGEX message](../message/ee_find_regex)). This structure is obsolete. Newer plug-ins should use the [FIND\_REGEX\_INFO\_EX structure](find_regex_info_ex) instead.

```cpp
typedef struct _FIND_REGEX_INFO {
	size_t cbSize; // sizeof( FIND_REGEX_INFO )
	UINT nFlags;
	LPCWSTR pszRegex;
	LPCWSTR pszText;
	LPCWSTR* ppszStart;
	LPCWSTR* ppszEnd;
	LPCWSTR* ppszNext;
	LPCWSTR pszReplace; // new v9
	LPWSTR pszResult; // new v9
	UINT cchResult; // new v9
} FIND_REGEX_INFO;
```

## Members

`cbSize`

\[in\] Size of this data structure, in bytes. Set this member to sizeof( FIND\_REGEX\_INFO ) before sending the EE\_FIND\_REGEX message.

`nFlags`

\[in\] Specifies a combination of the following values.

| Value | Meaning |
| --- | --- |
| FLAG\_FIND\_CASE | Matches cases. |
| FLAG\_FIND\_ONLY\_WORD | Searches only words. |

Initialize the structure with zeros before you set its members, for example with `= { 0 }`. The unused bytes after this field must be 0.

`pszRegex`

\[in\] Specifies a regular expression to search for.

`pszText`

\[in\] Specifies a string to search.

`ppszStart`

\[out\] The pointer at the beginning of the string where the regular expression matches.

`ppszEnd`

\[out\] The pointer at the end of the string where the regular expression matches.

`ppszNext`

\[out\] The pointer at the position of the string where the next regular expression search should occur if necessary.

`pszReplace`

\[in\] Specifies a replace expression.

`pszResult`

\[out\] Specifies a pointer to the buffer to receive the string made from the replace expression for the match. The rest of `pszText` is not included. The buffer is not changed if there is no match. This field is not used if `pszReplace` is NULL or `cchResult` is 0.

`cchResult`

\[in\] Specifies the size of the buffer in characters. The buffer must be large enough for the whole string and the terminating null character. The string is not truncated.

## Version

Supported on Version 6.00 or later. However, the `pszReplace`, `pszResult`, and `cchResult` fields were added in Version 9.00.
