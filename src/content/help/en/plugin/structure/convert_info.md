# CONVERT\_INFO

Used by
[EE\_CONVERT\_EX](../message/ee_convert_ex) message.

```cpp
typedef struct _CONVERT_INFO {
	UINT cbSize;
	UINT nFlags;
	LPCWSTR pszCustomChars;
	LPCWSTR pszSeparator;
	LPCWSTR pszLocale;
	UINT nSortFlags;
} CONVERT_INFO;
```

## Fields

`cbSize`

Specifies sizeof( CONVERT\_INFO ).

`nFlags`

Specify one of the values from FLAG\_MAKE\_LOWER to FLAG\_SORT\_SPLIT\_STRINGS. These values cannot be combined with each other. You can combine the value with FLAG\_CONVERT\_SELECT\_ALL and the values after it.

| Value | Meaning |
| --- | --- |
| FLAG\_MAKE\_LOWER | Converts to lowercase characters. |
| FLAG\_MAKE\_UPPER | Converts to uppercase characters. |
| FLAG\_HAN\_TO\_ZEN | Converts to full-size characters. |
| FLAG\_ZEN\_TO\_HAN | Converts to half-width characters. |
| FLAG\_CAPITALIZE | Capitalizes the first letter of each word. |
| FLAG\_MAKE\_LOWER\_L | Converts to lowercase characters (locale-dependent). |
| FLAG\_MAKE\_UPPER\_L | Converts to uppercase characters (locale-dependent). |
| FLAG\_CAPITALIZE\_L | Capitalizes the first letter of each word (locale-dependent). |
| FLAG\_NORM\_FORM\_C | Normalizes to Normalization Form C. |
| FLAG\_NORM\_FORM\_D | Normalizes to Normalization Form D. |
| FLAG\_NORM\_FORM\_KC | Normalizes to Normalization Form KC. |
| FLAG\_NORM\_FORM\_KD | Normalizes to Normalization Form KD. |
| FLAG\_TRIM\_RIGHT | Deletes white spaces at the end of lines. |
| FLAG\_TRIM\_LEFT | Deletes white spaces at the beginning of lines. |
| FLAG\_INDENT | Indents the lines. Supported on Version 24.0 or later. |
| FLAG\_UNINDENT | Unindents the lines. Supported on Version 24.0 or later. |
| FLAG\_ENCODE\_HTML\_CHAR\_REF | Encodes to HTML character references. |
| FLAG\_ENCODE\_HTML\_CHAR\_ENTITY\_REF | Encodes to HTML character entity references. |
| FLAG\_DECODE\_HTML\_CHAR\_REF | Decodes HTML character references. |
| FLAG\_ENCODE\_UCN | Encodes to Universal Character Names. |
| FLAG\_DECODE\_UCN | Decodes Universal Character Names. |
| FLAG\_ENCODE\_PERCENT | Encodes with percent encoding. |
| FLAG\_ENCODE\_PERCENT\_UTF8 | Encodes with percent encoding (UTF-8). |
| FLAG\_DECODE\_PERCENT | Decodes percent encoding. |
| FLAG\_DECODE\_PERCENT\_UTF8 | Decodes percent encoding (UTF-8). |
| FLAG\_ENCODE\_BASE64 | Encodes with Base64. |
| FLAG\_ENCODE\_BASE64\_UTF8 | Encodes with Base64 (UTF-8). |
| FLAG\_DECODE\_BASE64 | Decodes Base64. |
| FLAG\_DECODE\_BASE64\_UTF8 | Decodes Base64 (UTF-8). |
| FLAG\_DECODE\_MIME\_BASE64 | Decodes MIME Base64. Supported on Version 22.5.1 or later. |
| FLAG\_MARKDOWN\_TO\_HTML | Converts Markdown to HTML. Supported on Version 25.0 or later. |
| FLAG\_HTML\_TO\_MARKDOWN | Converts HTML to Markdown. Supported on Version 25.0 or later. |
| FLAG\_MARKDOWN\_TO\_TEXT | Converts Markdown to plain text. Supported on Version 25.0 or later. |
| FLAG\_HTML\_TO\_TEXT | Converts HTML to plain text. Supported on Version 25.0 or later. |
| FLAG\_SORT\_SPLIT\_STRINGS | Sorts the strings split by `pszSeparator`, or removes their duplicates, as specified by `nSortFlags`. `pszSeparator` must not be empty, and `nSortFlags` must include SORT\_ENABLED and/or SORT\_DELETE\_DUPLICATE. |
| FLAG\_CONVERT\_SELECT\_ALL | Converts the entire text. If this flag is not set, EE\_CONVERT\_EX converts the characters only in the selection. |
| FLAG\_CONVERT\_KATA | Converts Katakana. |
| FLAG\_CONVERT\_ALPHANUMERIC | Converts Alphabets and numeric characters. |
| FLAG\_CONVERT\_MARK | Converts marks. |
| FLAG\_CONVERT\_SPACE | Converts spaces. |
| FLAG\_CONVERT\_KANA\_MARK | Converts Kana marks. |
| FLAG\_CONVERT\_CUSTOM | When FLAG\_HAN\_TO\_ZEN or FLAG\_ZEN\_TO\_HAN is specified, the `pszCustomChars` field specifies which individual characters should be converted. If this value is specified, you must also specify the `pszCustomChars` field, and FLAG\_CONVERT\_KATA, FLAG\_CONVERT\_ALPHANUMERIC, FLAG\_CONVERT\_MARK, FLAG\_CONVERT\_SPACE, FLAG\_CONVERT\_KANA\_MARK values are ignored. |
| FLAG\_JAPANESE\_YEN | Converts U+005C (REVERSE SOLIDUS) to U+FFE5 (FULLWIDTH YEN SIGN), and vice versa. |
| FLAG\_KOREAN\_WON | Converts U+005C (REVERSE SOLIDUS) to U+FFE6 (FULLWIDTH WON SIGN), and vice versa. |
| FLAG\_RIGHT\_SINGLE\_QUOTATION | Converts U+0027 (APOSTROPHE) to U+2019 (RIGHT SINGLE QUOTATION MARK), and vice versa. |
| FLAG\_RIGHT\_DOUBLE\_QUOTATION | Converts U+0022 (QUOTATION MARK) to U+201D (RIGHT DOUBLE QUOTATION MARK), and vice versa. |

If FLAG\_HAN\_TO\_ZEN or FLAG\_ZEN\_TO\_HAN is specified, one or more of FLAG\_CONVERT\_KATA, FLAG\_CONVERT\_ALPHANUMERIC, FLAG\_CONVERT\_MARK, FLAG\_CONVERT\_SPACE, FLAG\_CONVERT\_KANA\_MARK, and FLAG\_CONVERT\_CUSTOM must also be specified. Otherwise, the conversion fails.

`pszCustomChars`

You can set a combination of individual full-width characters you want to convert if FLAG\_CONVERT\_CUSTOM is specified. Specify the full-width forms of the characters even when converting to full-width characters (FLAG\_HAN\_TO\_ZEN). Set this parameter NULL if not used.

`pszSeparator`

Specifies a string as a separator when splitting a string if FLAG\_SORT\_SPLIT\_STRINGS is specified.

`pszLocale`

Specifies the locale used to sort. If this is empty, the locale specified in the Customize dialog box is used.

`nSortFlags`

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

## Version

Supported on Version 22.1 or later.
