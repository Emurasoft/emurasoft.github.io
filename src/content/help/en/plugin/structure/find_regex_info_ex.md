# FIND\_REGEX\_INFO\_EX

Used by [Editor\_FindRegex inline function](../macro/editor_findregex) ( [EE\_FIND\_REGEX message](../message/ee_find_regex)).

```cpp
typedef struct _FIND_REGEX_INFO_EX {
	size_t cbSize; // sizeof( FIND_REGEX_INFO_EX )
	UINT64 nFlags;
	LPCWSTR pszRegex;
	LPCWSTR pszText;
	LPCWSTR* ppszStart;
	LPCWSTR* ppszEnd;
	LPCWSTR* ppszNext;
	LPCWSTR pszReplace;
	LPWSTR pszResult;
	UINT cchResult;
	LPCWSTR pszStartAt;
	UINT nBackRefResult;
	UINT nBackRefBuf;
	BACK_REF BackRef[MAX_BACK_REF];
} FIND_REGEX_INFO_EX;
```

## Members

`cbSize`

\[in\] Size of this data structure, in bytes. Set this member to sizeof( FIND\_REGEX\_INFO\_EX ) before sending the EE\_FIND\_REGEX message.

`nFlags`

\[in\] Specifies a combination of the following values.

| Value | Meaning |
| --- | --- |
| FLAG\_FIND\_CASE | Matches cases. |
| FLAG\_FIND\_FUZZY | This special flag uses fuzzy matching, and disables regular expressions. You cannot combine fuzzy matching with regular expressions. Cannot be combined with FLAG\_FIND\_REGEX\_BOOST, FLAG\_FIND\_REGEX\_ONIGMO, FLAG\_FIND\_REGEX\_ONIGMO\_PERL, or FLAG\_FIND\_SEPARATE\_CRLF. Supported on Version 22.0 or later. |
| FLAG\_FIND\_ONLY\_WORD | Searches only words. |
| FLAG\_FIND\_REGEX\_BOOST | Uses Boost.Regex as the regular expression engine. |
| FLAG\_FIND\_REGEX\_ONIGMO | Uses Onigmo as the regular expression engine, using the Ruby syntax. |
| FLAG\_FIND\_REGEX\_ONIGMO\_PERL | Uses Onigmo as the regular expression engine, using the Perl syntax. Supported on Version 24.4 or later. |
| FLAG\_FIND\_SEPARATE\_CRLF | Treats CR and LF separately. |

`pszRegex`

\[in\] Specifies a regular expression to search for.

`pszText`

\[in\] Specifies a string to search.

`ppszStart`

\[out\] The pointer at the beginning of the string where the regular expression matches. If FLAG\_FIND\_FUZZY is specified, this pointer is not set. Use BackRef\[0\] instead.

`ppszEnd`

\[out\] The pointer at the end of the string where the regular expression matches. If FLAG\_FIND\_FUZZY is specified, this pointer is not set. Use BackRef\[0\] instead.

`ppszNext`

\[out\] The pointer at the position of the string where the next regular expression search should occur if necessary.

`pszReplace`

\[in\] Specifies a replace expression.

`pszResult`

\[out\] Specifies a pointer to the buffer to receive the string made from the replace expression for the match. The rest of `pszText` is not included. The buffer is not changed if there is no match. This field is not used if `pszReplace` is NULL or `cchResult` is 0.

`cchResult`

\[in\] Specifies the size of the buffer in characters. The buffer must be large enough for the whole string and the terminating null character. The string is not truncated.

`pszStartAt`

\[in\] Specifies the starting position where the search begins. If this is NULL, the search starts at the beginning of the string (pszText).

`nBackRefResult`

\[out\] Returns the number of elements stored in the `BackRef` field, including BackRef\[0\], which is the whole match. If a group did not take part in the match, that group and the groups after it are not returned. This field is set only if a string is found.

`nBackRefBuf`

\[in\] Specifies the maximum number of elements to receive in the `BackRef` field, up to MAX\_BACK\_REF, or 0 if you don't need to receive backreferences.

`BackRef`

\[out\] Returns backreferences. For example, BackRef\[0\] = \\0, BackRef\[1\] = \\1, BackRef\[2\] = \\2, ..., BackRef\[1000\] = \\k<1000>. Each element is a BACK\_REF structure.

```cpp
typedef struct _BACK_REF {
	UINT cchBegin;
	UINT cchEnd;
} BACK_REF;
```

`cchBegin` is the offset, in characters from the beginning of `pszText`, of the start of the backreference, and `cchEnd` is the offset of its end.

## Version

Supported on Version 15.7 or later. However, the `pszStartAt`, `nBackRefResult`, `nBackRefBuf`, and `BackRef` fields were added in Version 15.9.
