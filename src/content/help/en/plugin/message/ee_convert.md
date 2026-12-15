# EE\_CONVERT

Converts characters. You can send this message explicitly. The
[Editor\_Convert](../macro/editor_convert) inline function sends the [EE\_CONVERT\_EX](ee_convert_ex) message instead.

```cpp
EE_CONVERT
wParam = (WPARAM) (UINT) nFlags;
lParam = (LPARAM) (LPCWSTR) szChars;
```

## Parameters

`nFlags`

You can specify a combination of the following values.

| Value | Meaning |
| --- | --- |
| FLAG\_MAKE\_LOWER | Converts to lowercase characters. |
| FLAG\_MAKE\_UPPER | Converts to uppercase characters. |
| FLAG\_HAN\_TO\_ZEN | Converts to full-size characters. |
| FLAG\_ZEN\_TO\_HAN | Converts to half-size characters |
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
| FLAG\_INDENT | Indents the lines. |
| FLAG\_UNINDENT | Unindents the lines. |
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
| FLAG\_DECODE\_MIME\_BASE64 | Decodes MIME Base64. |
| FLAG\_MARKDOWN\_TO\_HTML | Converts Markdown to HTML. |
| FLAG\_HTML\_TO\_MARKDOWN | Converts HTML to Markdown. |
| FLAG\_MARKDOWN\_TO\_TEXT | Converts Markdown to plain text. |
| FLAG\_HTML\_TO\_TEXT | Converts HTML to plain text. |
| FLAG\_CONVERT\_SELECT\_ALL | Converts the entire text. If this flag is not set, EE\_CONVERT converts the characters only in the selection. |
| FLAG\_CONVERT\_KATA | Converts Katakana. |
| FLAG\_CONVERT\_ALPHANUMERIC | Converts Alphabets and numeric characters. |
| FLAG\_CONVERT\_MARK | Converts marks. |
| FLAG\_CONVERT\_SPACE | Converts spaces. |
| FLAG\_CONVERT\_KANA\_MARK | Converts Kana marks. |
| FLAG\_CONVERT\_CUSTOM | When FLAG\_HAN\_TO\_ZEN or FLAG\_ZEN\_TO\_HAN is specified, the szChars parameter specifies which individual characters should be converted. If this value is specified, you must also specify the szChars parameter, and FLAG\_CONVERT\_KATA, FLAG\_CONVERT\_ALPHANUMERIC, FLAG\_CONVERT\_MARK, FLAG\_CONVERT\_SPACE, FLAG\_CONVERT\_KANA\_MARK values are ignored. |
| FLAG\_JAPANESE\_YEN | Converts U+005C (REVERSE SOLIDUS) to U+FFE5 (FULLWIDTH YEN SIGN), and vice versa. |
| FLAG\_KOREAN\_WON | Converts U+005C (REVERSE SOLIDUS) to U+FFE6 (FULLWIDTH WON SIGN), and vice versa. |
| FLAG\_RIGHT\_SINGLE\_QUOTATION | Converts U+0027 (APOSTROPHE) to U+2019 (RIGHT SINGLE QUOTATION MARK), and vice versa. |
| FLAG\_RIGHT\_DOUBLE\_QUOTATION | Converts U+0022 (QUOTATION MARK) to U+201D (RIGHT DOUBLE QUOTATION MARK), and vice versa. |

`szChars`

You can set a combination of individual full-width characters you want to convert if FLAG\_CONVERT\_CUSTOM is specified. Set this parameter NULL if not used.

## Return Values

If the message succeeds, the return value is nonzero. If the message fails,
the return value is zero.
