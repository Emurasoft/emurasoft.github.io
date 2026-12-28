# Regular Expression Search Examples

Select **Regular expressions** in the dialog box to use these examples.

## Examples to Find

| To find | **Find** |
| --- | --- |
| Text in double quotation marks | `".*?"` |
| Text in brackets \[ \] | `\[[^\[]*?\]` |
| A variable name | `[a-zA-Z_][a-zA-Z_0-9]*` |
| An IPv4 address | `([0-9]{1,3})\.([0-9]{1,3})\.([0-9]{1,3})\.([0-9]{1,3})` |
| A URL | `(\S+)://([^:/]+)(:(\d+))?(/[^#\s]*)(#(\S+))?` |
| A tab and the rest of the line | `\t.*$` |
| An empty line | `^$` |

## Examples to Replace

| To do this | **Find** | **Replace with** |
| --- | --- | --- |
| Insert // at the start of lines | `^` | `//` |
| Remove // at the start of lines | `^//` | |
| Remove spaces at the end of lines | `\s+?$` | |
| Change (abc) to \[abc\] | `\((.*?)\)` | `\[\1\]` |
| Change `<H3 …>` to `<H4 …>` | `<H3(.*?)>` | `<H4\1>` |
| Change 9/13/2003 to 2003.9.13 | `([0-9]{1,2})/([0-9]{1,2})/([0-9]{2,4})` | `\3\.\1\.\2` |
| Change a to z to uppercase | `[a-z]` | `\U\0` |
| Capitalize all words | `([a-zA-Z])([a-zA-Z]*)` | `\U\1\L\2` |

To change uppercase letters, select **Match case**.

## East Asian Characters

| To find | **Find** |
| --- | --- |
| Hiragana | `[\x{3041}-\x{309e}]` |
| Full-width Katakana | `[\x{309b}-\x{309c}\x{30a1}-\x{30fe}]` |
| Half-width Katakana | `[\x{ff61}-\x{ff9f}]` |
| CJK ideographs | `[\x{3400}-\x{9fff}\x{f900}-\x{fa2d}]` |
| CJK symbols | `[\x{3000}-\x{3037}]` |
| Hangul | `[\x{1100}-\x{11f9}\x{3131}-\x{318e}\x{ac00}-\x{d7a3}]` |

## See Also

- [To Use Regular Expressions](search_regexp)
- [Regular Expression Syntax](search_regexp_syntax)
- [Replacement Expression Syntax](replacement_expression_syntax)
