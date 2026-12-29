# HighlightProp Object

This object has the settings of the [**Highlight (1)** page](../../dlg/properties/highlight1/index) and the [**Highlight (2)** page](../../dlg/properties/highlight2/index) of **Configuration Properties**. To get it, use the [`Highlight`](../config/highlight) property of the [`Config` object](../config/index). After you change the settings, call the [`Save` method](../config/save).

## Properties

| Property | Description |
| --- | --- |
| [`AutoCompleteBrackets`](auto_complete_brackets) | Corresponds to the **Auto-complete brackets/quotation marks** check box in the [**Highlight (2)** page](../../dlg/properties/highlight2/index) of Configuration Properties. |
| [`CommentBegin`](comment_begin) | Corresponds to the **Comments** group box - **Begin** text box in the [**Highlight (2)** page](../../dlg/properties/highlight2/index) of Configuration Properties. |
| [`CommentEnd`](comment_end) | Corresponds to the **Comments** group box - **End** text box in the [**Highlight (2)** page](../../dlg/properties/highlight2/index) of Configuration Properties. |
| [`Enabled`](enabled) | Corresponds to the **Enable keyword highlight** check box in the [**Highlight (1)** page](../../dlg/properties/highlight1/index) of Configuration Properties. |
| [`EscapeCharacter`](escape_character) | Corresponds to the **Strings enclosed in quotation marks** group box - **Escape character** text box in the [**Highlight (2)** page](../../dlg/properties/highlight2/index) of Configuration Properties. |
| [`HighlightCharRef`](highlight_char_ref) | Corresponds to the **HTML character reference** item of the **Active String** list box in the [**Link** page](../../dlg/properties/link/index) of Configuration Properties. |
| [`HighlightMatchingBrackets`](highlight_matching_brackets) | Corresponds to the **Highlight matching brackets** check box in the [**Highlight (2)** page](../../dlg/properties/highlight2/index) of Configuration Properties. |
| [`HighlightMatchingTag`](highlight_matching_tag) | Corresponds to the **Highlight matching tag** check box in the [**Highlight (2)** page](../../dlg/properties/highlight2/index) of Configuration Properties. |
| [`LineComment1`](line_comment1) | Corresponds to the **Comments** group box - **Line comment** (1) text box in the [**Highlight (2)** page](../../dlg/properties/highlight2/index) of Configuration Properties. |
| [`LineComment2`](line_comment2) | Corresponds to the **Comments** group box - **Line comment** (2) text box in the [**Highlight (2)** page](../../dlg/properties/highlight2/index) of Configuration Properties. |
| [`List`](list) | Retrieves the [`HighlightList` collection](../highlight_list/index). |
| [`QuoteContinue`](quote_continue) | Corresponds to the **Strings enclosed in quotation marks** group box - **Continue to the next line** check box in the [**Highlight (2)** page](../../dlg/properties/highlight2/index) of Configuration Properties. |
| [`QuoteDouble`](quote_double) | Corresponds to the **Strings enclosed in quotation marks** group box - **Double quotation marks** \["..."\] check box in the [**Highlight (2)** page](../../dlg/properties/highlight2/index) of Configuration Properties. |
| [`QuoteSingle`](quote_single) | Corresponds to the **Strings enclosed in quotation marks** group box - **Single quotation marks** \['...'\] check box in the [**Highlight (2)** page](../../dlg/properties/highlight2/index) of Configuration Properties. |
| [`ScriptBegin`](script_begin) | Corresponds to the **Script** group box - **Begin** text box in the [**Highlight (2)** page](../../dlg/properties/highlight2/index) of Configuration Properties. |
| [`ScriptEnd`](script_end) | Corresponds to the **Script** group box - **End** text box in the [**Highlight (2)** page](../../dlg/properties/highlight2/index) of Configuration Properties. |
| [`SpecialSyntax`](special_syntax) | Corresponds to the **Special syntax** drop-down list box in the [**Highlight (2)** page](../../dlg/properties/highlight2/index) of Configuration Properties. |
| [`TagBegin`](tag_begin) | Corresponds to the **Begin tag** text box in the [**Highlight (1)** page](../../dlg/properties/highlight1/index) of Configuration Properties. |
| [`TagEnd`](tag_end) | Corresponds to the **End tag** text box in the [**Highlight (1)** page](../../dlg/properties/highlight1/index) of Configuration Properties. |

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
