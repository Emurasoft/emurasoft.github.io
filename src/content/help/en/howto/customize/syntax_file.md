# To Create a Syntax File

A syntax file (`.esy`) contains the keywords and the colors of a programming language. Create one for a language that EmEditor does not know, or to share your keywords with other people.

1. Select a [configuration](config_select) of a language that is like yours, such as Perl.
2. On the **Tools** menu, select [**Properties for Current Configuration**](../../cmd/tools/customize), and open the [**Highlight (1)** page](../../dlg/properties/highlight1/index).
3. Click **Export**, and save the file with a new name.
4. Open the file in EmEditor, change the options and the keywords, and save the file.
5. [Create a configuration](config_new) for your language.
6. In the properties of the new configuration, open the **Highlight (1)** page, click **Import**, and select your file.

## Options of the Language

Each option is on a line of its own at the start of the file.

| Option | Value |
| --- | --- |
| `#Highlight=` | `on` to show the keywords in colors, or `off` |
| `#BeginTag=`, `#EndTag=` | The characters around a tag, such as `<` and `>` for HTML |
| `#CommentBegin=`, `#CommentEnd=` | The marks around a comment, such as `/*` and `*/` for C++ |
| `#LineComment1=`, `#LineComment2=` | The marks that start a comment until the end of the line, such as `//` for C++ |
| `#SingleQuote=`, `#DoubleQuote=` | `on` to show strings in single or double quotation marks in a color, or `off` |
| `#ContinueQuote=` | `on` if a string can continue on the next line, or `off` |
| `#Escape=` | The character that lets a quotation mark be a part of a string, such as `\` |
| `#ScriptBegin=`, `#ScriptEnd=` | The marks around a script, such as `<?` and `?>` for PHP |
| `#SpecialSyntax=` | `HTML` for web pages with script tags, `HTML-Embedded` for PHP and JSP, `Markdown` for Markdown, or `off` |
| `#HighlightBraces=` | `on` to highlight matching brackets, or `off` |

These options are the same as those on the [**Highlight (2)** page](../../dlg/properties/highlight2/index).

## Keywords

Write each keyword on a line of its own. A `#Keyword` line sets the options of all the keywords below it.

```text
#Keyword color=1,word=on
if
else
#Keyword color=2,word=on,case=on
String
```

| Option | Value |
| --- | --- |
| `color` | The number of the color. To see the colors, open the [**Display** page](../../dlg/properties/display/index) of the properties, and find **Highlight (1)** and the next items in the list. |
| `word` | `on` to highlight only whole words |
| `case` | `on` to match uppercase and lowercase |
| `rightall` | `on` to highlight the text at the right of the keyword too |
| `rightall2` | The same as `rightall`, but the color continues to the edge of the window |
| `insidetag` | `on` to highlight the keyword only in a tag |
| `regexp` | `on` if the keyword is a [regular expression](../search/search_regexp) |

If a keyword contains `#`, `;`, or `^`, type `^` before this character.

## See Also

- [To Highlight Specified Words](usage_hilite)
- [To Create a Configuration](config_new)
