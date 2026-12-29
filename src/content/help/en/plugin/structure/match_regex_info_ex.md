# MATCH\_REGEX\_INFO\_EX

Used by [Editor\_MatchRegex inline function](../macro/editor_matchregex) ( [EE\_MATCH\_REGEX message](../message/ee_match_regex)).

```cpp
typedef struct _MATCH_REGEX_INFO_EX {
	size_t cbSize; // sizeof( MATCH_REGEX_INFO_EX )
	UINT64 nFlags;
	LPCWSTR pszRegex;
	LPCWSTR pszText;
	LPCWSTR pszReplace;
	LPWSTR pszResult;
	UINT cchResult;
} MATCH_REGEX_INFO_EX;
```

## Members

`cbSize`

\[in\] Size of this data structure, in bytes. Set this member to sizeof( MATCH\_REGEX\_INFO\_EX ) before sending the EE\_MATCH\_REGEX message.

`nFlags`

\[in\] Specifies a combination of the following values.

| Value | Meaning |
| --- | --- |
| FLAG\_FIND\_CASE | Matches cases. |
| FLAG\_FIND\_FUZZY | This special flag uses fuzzy matching, and disables regular expressions. You cannot combine fuzzy matching with regular expressions. Cannot be combined with FLAG\_FIND\_REGEX\_BOOST, FLAG\_FIND\_REGEX\_ONIGMO, FLAG\_FIND\_REGEX\_ONIGMO\_PERL, or FLAG\_FIND\_SEPARATE\_CRLF. Supported on Version 22.0 or later. |
| FLAG\_FIND\_REGEX\_BOOST | Uses Boost.Regex as the regular expression engine. |
| FLAG\_FIND\_REGEX\_ONIGMO | Uses Onigmo as the regular expression engine, using the Ruby syntax. |
| FLAG\_FIND\_REGEX\_ONIGMO\_PERL | Uses Onigmo as the regular expression engine, using the Perl syntax. Supported on Version 24.4 or later. |
| FLAG\_FIND\_SEPARATE\_CRLF | Treats CR and LF separately. |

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

Supported on Version 15.7 or later.
