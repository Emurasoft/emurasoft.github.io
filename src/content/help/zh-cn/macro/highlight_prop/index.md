# HighlightProp 对象

此对象包含配置属性的 [**高亮（1）** 页面](../../dlg/properties/highlight1/index)和[**高亮（2）** 页面](../../dlg/properties/highlight2/index)中的设置。要获取此对象，请使用 [`Config` 对象](../config/index)的 [`Highlight`](../config/highlight) 属性。更改设置后，请调用 [`Save` 方法](../config/save)。

## 属性

| 属性 | 说明 |
| --- | --- |
| [`AutoCompleteBrackets`](auto_complete_brackets) | 指定是否在输入左括号或左引号时，自动插入右括号或右引号。 |
| [`CommentBegin`](comment_begin) | 指定单行或多行注释开头的字符串。 |
| [`CommentEnd`](comment_end) | 指定单行或多行注释结尾的字符串。 |
| [`Enabled`](enabled) | 指定是否高亮显示 [`List`](list) 属性中的单词。 |
| [`EscapeCharacter`](escape_character) | 指定使字符串中的引号成为普通字符的转义字符。 |
| [`HighlightCharRef`](highlight_char_ref) | 指定是否将 HTML 字符引用（例如 \&copy;）作为活动字符串。 |
| [`HighlightMatchingBrackets`](highlight_matching_brackets) | 指定是否在光标位于括号处时，高亮显示配对的括号。 |
| [`HighlightMatchingTag`](highlight_matching_tag) | 指定是否在光标位于 XML 或 XHTML 文档的标签中时，高亮显示配对的标签。 |
| [`LineComment1`](line_comment1) | 指定行注释开头的第一种字符串。注释一直延续到行末。 |
| [`LineComment2`](line_comment2) | 指定行注释开头的第二种字符串。注释一直延续到行末。 |
| [`List`](list) | 检索 [`HighlightList` 集合](../highlight_list/index)。 |
| [`QuoteContinue`](quote_continue) | 指定是否允许引号内的字符串延续到下一行。 |
| [`QuoteDouble`](quote_double) | 指定是否高亮显示双引号内的字符串。 |
| [`QuoteSingle`](quote_single) | 指定是否高亮显示单引号内的字符串。 |
| [`ScriptBegin`](script_begin) | 指定文档中脚本开头的字符串。 |
| [`ScriptEnd`](script_end) | 指定文档中脚本结尾的字符串。 |
| [`SpecialSyntax`](special_syntax) | 指定特殊语法，例如 HTML 或 Markdown。 |
| [`TagBegin`](tag_begin) | 指定标签开头的字符。 |
| [`TagEnd`](tag_end) | 指定标签结尾的字符。 |

## 示例

### \[JavaScript\]

下面的示例添加要高亮显示的单词。

```javascript
cfg = document.Config;
cfg.Highlight.Enabled = true;
cfg.Highlight.List.Add( "TODO", 0, true, false, false, true, false, false );
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。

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
