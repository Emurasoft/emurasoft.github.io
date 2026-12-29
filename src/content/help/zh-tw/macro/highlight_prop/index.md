# HighlightProp 物件

此物件包含 **組態屬性** 中 [**醒目提示 (1)** 頁面](../../dlg/properties/highlight1/index)和[**醒目提示 (2)** 頁面](../../dlg/properties/highlight2/index) 的設定。若要取得此物件，請使用 [`Config` 物件](../config/index)的 [`Highlight`](../config/highlight) 屬性。變更設定之後，請呼叫 [`Save` 方法](../config/save)。

## 屬性

| 屬性 | 說明 |
| --- | --- |
| [`AutoCompleteBrackets`](auto_complete_brackets) | 指定是否在輸入左括弧或左引號時，自動插入對應的右括弧或右引號。 |
| [`CommentBegin`](comment_begin) | 指定單行或多行註解開頭的字串。 |
| [`CommentEnd`](comment_end) | 指定單行或多行註解結尾的字串。 |
| [`Enabled`](enabled) | 指定是否醒目提示 [`List`](list) 屬性中的單字。 |
| [`EscapeCharacter`](escape_character) | 指定逸出字元，字串內位於此字元後面的引號會視為一般字元。 |
| [`HighlightCharRef`](highlight_char_ref) | 指定是否將 HTML 字元參考（例如 \&copy;）視為主動字串。 |
| [`HighlightMatchingBrackets`](highlight_matching_brackets) | 指定是否在游標位於括弧處時，醒目提示配對的括弧。 |
| [`HighlightMatchingTag`](highlight_matching_tag) | 指定是否在游標位於 XML 或 XHTML 文件的標籤內時，醒目提示配對的標籤。 |
| [`LineComment1`](line_comment1) | 指定第一個行註解字串，從該字串到行尾都是註解。 |
| [`LineComment2`](line_comment2) | 指定第二個行註解字串，從該字串到行尾都是註解。 |
| [`List`](list) | 檢索 [`HighlightList` 集合](../highlight_list/index)。 |
| [`QuoteContinue`](quote_continue) | 指定引號內的字串是否能延續到下一行。 |
| [`QuoteDouble`](quote_double) | 指定是否醒目提示雙引號內的字串。 |
| [`QuoteSingle`](quote_single) | 指定是否醒目提示單引號內的字串。 |
| [`ScriptBegin`](script_begin) | 指定文件中指令碼開頭的字串。 |
| [`ScriptEnd`](script_end) | 指定文件中指令碼結尾的字串。 |
| [`SpecialSyntax`](special_syntax) | 指定特殊語法，例如 HTML 或 Markdown。 |
| [`TagBegin`](tag_begin) | 指定標籤開頭的字元。 |
| [`TagEnd`](tag_end) | 指定標籤結尾的字元。 |

## 範例

### \[JavaScript\]

以下範例會新增要醒目提示的單字。

```javascript
cfg = document.Config;
cfg.Highlight.Enabled = true;
cfg.Highlight.List.Add( "TODO", 0, true, false, false, true, false, false );
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。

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
