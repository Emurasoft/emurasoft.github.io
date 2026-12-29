# HighlightProp Object

This object has the settings of the [**Highlight (1)** page](../../dlg/properties/highlight1/index) and the [**Highlight (2)** page](../../dlg/properties/highlight2/index) of **Configuration Properties**. To get it, use the [`Highlight`](../config/highlight) property of the [`Config` object](../config/index). After you change the settings, call the [`Save` method](../config/save).

## Properties

| Property | Description |
| --- | --- |
| [`AutoCompleteBrackets`](auto_complete_brackets) | Specifies whether the closing bracket or quotation mark is inserted when you type the opening one. |
| [`CommentBegin`](comment_begin) | Specifies the string that begins a comment of one or more lines. |
| [`CommentEnd`](comment_end) | Specifies the string that ends a comment of one or more lines. |
| [`Enabled`](enabled) | Specifies whether the words of the [`List`](list) property are highlighted. |
| [`EscapeCharacter`](escape_character) | Specifies the character that makes a quotation mark inside a string a normal character. |
| [`HighlightCharRef`](highlight_char_ref) | Specifies whether HTML character references, such as \&copy;, are active strings. |
| [`HighlightMatchingBrackets`](highlight_matching_brackets) | Specifies whether the matching bracket is highlighted when the cursor is at a bracket. |
| [`HighlightMatchingTag`](highlight_matching_tag) | Specifies whether the matching tag is highlighted when the cursor is in a tag of an XML or XHTML document. |
| [`LineComment1`](line_comment1) | Specifies the first string that begins a comment until the end of the line. |
| [`LineComment2`](line_comment2) | Specifies the second string that begins a comment until the end of the line. |
| [`List`](list) | Retrieves the [`HighlightList` collection](../highlight_list/index). |
| [`QuoteContinue`](quote_continue) | Specifies whether a string in quotation marks can continue on the next line. |
| [`QuoteDouble`](quote_double) | Specifies whether strings in double quotation marks are highlighted. |
| [`QuoteSingle`](quote_single) | Specifies whether strings in single quotation marks are highlighted. |
| [`ScriptBegin`](script_begin) | Specifies the string that begins a script in a document. |
| [`ScriptEnd`](script_end) | Specifies the string that ends a script in a document. |
| [`SpecialSyntax`](special_syntax) | Specifies the special syntax, such as HTML or Markdown. |
| [`TagBegin`](tag_begin) | Specifies the character that begins a tag. |
| [`TagEnd`](tag_end) | Specifies the character that ends a tag. |

## Examples

### \[JavaScript\]

The following example adds a word to highlight.

```javascript
cfg = document.Config;
cfg.Highlight.Enabled = true;
cfg.Highlight.List.Add( "TODO", 0, true, false, false, true, false, false );
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.

```{toctree}
:hidden:
:maxdepth: 1
auto_complete_brackets
comment_begin
comment_end
enabled
escape_character
highlight_char_ref
highlight_matching_brackets
highlight_matching_tag
line_comment1
line_comment2
list
quote_continue
quote_double
quote_single
script_begin
script_end
special_syntax
tag_begin
tag_end
```
