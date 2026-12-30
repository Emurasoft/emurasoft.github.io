# FILTER\_INFO\_EX

Used by [EE\_FILTER](../message/ee_filter) and [EE\_GET\_FILTER](../message/ee_get_filter) messages.

```cpp
typedef struct _FILTER_INFO_EX {
	UINT cbSize;
	UINT64 flags;
	int iColumn;
	LPWSTR pszFilter;
	INT_PTR xBegin;
	INT_PTR xEnd;
	UINT cchFilter;
	int nVisibleLinesAbove;
	int nVisibleLinesBelow;
} FILTER_INFO_EX;
```

## Fields

`cbSize`

Specifies the size of this structure, sizeof( FILTER\_INFO\_EX ).

`flags`

Specifies a combination of the following values.

| Value | Meaning |
| --- | --- |
| FLAG\_FIND\_BOOKMARKED\_ONLY | Matches bookmarked lines only. This flag cannot be combined with FLAG\_FIND\_UNBOOKMARKED\_ONLY. |
| FLAG\_FIND\_CASE | Matches cases. |
| FLAG\_FIND\_CONTINUE | Specifies the EE\_FILTER message called next time should not clear the filter. This filter is not applied immediately after this message is called. This flag is used when you want to create multiple levels of the filter. It is similar to the FLAG\_FIND\_KEEP\_PREVIOUS flag, but since the actual filter is not applied each time the message is called, this method works faster if there are multiple filter levels. |
| FLAG\_FIND\_CR\_LF | Matches lines of which the newline character is CR and LF. This flag must be combined with FLAG\_FIND\_MATCH\_NL. |
| FLAG\_FIND\_CR\_ONLY | Matches lines of which the newline character is CR only. This flag must be combined with FLAG\_FIND\_MATCH\_NL. |
| FLAG\_FIND\_ESCAPE | Uses escape sequences. |
| FLAG\_FIND\_FUZZY | Uses fuzzy matching. Supported on Version 22.0 or later. |
| FLAG\_FIND\_KEEP\_PREVIOUS | Specifies the EE\_FILTER message should not clear the existing filter before applying the new filter. This flag is used when you want to create multiple levels of the filter. |
| FLAG\_FIND\_LOGICAL\_OR | Specifies a logical disjunction (logical OR) to the previous level in case of multiple levels of the filter. |
| FLAG\_FIND\_LF\_ONLY | Matches lines of which the newline character is LF only. This flag must be combined with FLAG\_FIND\_MATCH\_NL. |
| FLAG\_FIND\_LINK\_FILE | Specifies `pszFilter` is the file path to a linked file that contains multiple search strings divided by newlines. If a tab character is included in a line, the search string is the first string not including the tab character. `pszFilter` may be a relative path from the EmEditor install path. It may contain environment variables such as %USERPROFILE%. Supported on Version 21.6 or later. |
| FLAG\_FIND\_MATCH\_NL | Matches specified newline characters. This flag should be combined with FLAG\_FIND\_CR\_LF, FLAG\_FIND\_CR\_ONLY, FLAG\_FIND\_LF\_ONLY, and/or FLAG\_FIND\_NL\_OTHERS. |
| FLAG\_FIND\_NEGATIVE | Excludes the lines that match the specified string. |
| FLAG\_FIND\_NL\_OTHERS | Matches lines without a newline character. These lines include the last line of the file and very long lines that continue to the next line without a newline character. This flag must be combined with FLAG\_FIND\_MATCH\_NL. |
| FLAG\_FIND\_NUMBER\_RANGE | Matches a number range. This flag cannot be combined with FLAG\_FIND\_ESCAPE or FLAG\_FIND\_REG\_EXP. |
| FLAG\_FIND\_ONLY\_WORD | Searches only words. |
| FLAG\_FIND\_REG\_EXP | Uses a regular expression. |
| FLAG\_FIND\_REMOVE\_LAST | Removes the last added filter level. |
| FLAG\_FIND\_UNBOOKMARKED\_ONLY | Matches unbookmarked lines only. This flag cannot be combined with FLAG\_FIND\_BOOKMARKED\_ONLY. |
| FLAG\_FIND\_WHOLE\_STRING | Matches whole strings. |
| FLAG\_FILTER\_BEGIN | Specifies a begin filter. This flag cannot be combined with FLAG\_FILTER\_END. Supported on Version 20.1 or later. |
| FLAG\_FILTER\_END | Specifies an end filter. This flag cannot be combined with FLAG\_FILTER\_BEGIN. Supported on Version 20.1 or later. |

`iColumn`

Specifies the zero-based index of the column of the text you want to search, or -1 if you want to search whole lines, or -2 if you want to specify the beginning and end of the text in characters as `xBegin` and `xEnd`.

`pszFilter`

Specifies a string to search for.

`xBegin`

Specifies the zero-based index of the first character (in logical characters) of the text you want to search in each line, or -1 if you want to search the last characters of the line, the number of which is specified as `xEnd`. The `iColumn` must be -2 to enable this field.

`xEnd`

Specifies the zero-based index (in logical characters) of the character after the text you want to search in each line, or -1 if you want to search all the rest of the line. The `iColumn` must be -2 to enable this field.

`cchFilter`

Specifies the buffer size in characters for the string to retrieve. The buffer must be large enough for the whole string and the terminating null character. The string is not truncated.

`nVisibleLinesAbove`

Specifies the number of additional lines to display above matched lines, from 0 to 20. Uses the previously used value if -1 is specified. The EE\_GET\_FILTER message does not set this field. Use the EE\_INFO message with EI\_GET\_FILTER\_VISIBLE\_LINES\_ABOVE instead.

`nVisibleLinesBelow`

Specifies the number of additional lines to display below matched lines, from 0 to 20. Uses the previously used value if -1 is specified. The EE\_GET\_FILTER message does not set this field. Use the EE\_INFO message with EI\_GET\_FILTER\_VISIBLE\_LINES\_BELOW instead.

## Version

Supported on EmEditor Professional Version 16.0 or later.
