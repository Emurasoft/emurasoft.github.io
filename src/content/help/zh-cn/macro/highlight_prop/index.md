# HighlightProp 对象

此对象包含配置属性的 [**高亮（1）** 页面](../../dlg/properties/highlight1/index)和[**高亮（2）** 页面](../../dlg/properties/highlight2/index)中的设置。要获取此对象，请使用 [`Config` 对象](../config/index)的 [`Highlight`](../config/highlight) 属性。更改设置后，请调用 [`Save` 方法](../config/save)。

## 属性

| 属性 | 说明 |
| --- | --- |
| [`AutoCompleteBrackets`](auto_complete_brackets) | 与配置属性中 [**高亮（2）** 页面](../../dlg/properties/highlight2/index) 上的 **自动完成括号/引号** 复选框相对应。 |
| [`CommentBegin`](comment_begin) | 与配置属性中 [**高亮（2）** 页面](../../dlg/properties/highlight2/index) 上的 **注释** 群组框 \- **开始** 文本框相对应。 |
| [`CommentEnd`](comment_end) | 与配置属性中 [**高亮（2）** 页面](../../dlg/properties/highlight2/index) 上的 **注释** 群组框 \- **结束** 文本框相对应。 |
| [`Enabled`](enabled) | 与配置属性中 [**高亮（1）** 页面](../../dlg/properties/highlight1/index) 上的 **启用关键词高亮** 复选框相对应。 |
| [`EscapeCharacter`](escape_character) | 与配置属性中 [**高亮（2）** 页面](../../dlg/properties/highlight2/index) 上的 **引号内的字符串** 群组框 \- **转义字符** 文本框相对应。 |
| [`HighlightCharRef`](highlight_char_ref) | 与配置属性中 [**链接** 页面](../../dlg/properties/link/index) 上的 **活动字符串** 列表框中的 **HTML 字符引用** 项目相对应。 |
| [`HighlightMatchingBrackets`](highlight_matching_brackets) | 与配置属性中 [**高亮（2）** 页面](../../dlg/properties/highlight2/index) 上的 **高亮配对括号** 复选框相对应。 |
| [`HighlightMatchingTag`](highlight_matching_tag) | 与配置属性中 [**高亮（2）** 页面](../../dlg/properties/highlight2/index) 上的 **高亮配对标签** 复选框相对应。 |
| [`LineComment1`](line_comment1) | 与配置属性中 [**高亮（2）** 页面](../../dlg/properties/highlight2/index) 上的 **注释** 群组框 \- **行注释** (1) 文本框相对应。 |
| [`LineComment2`](line_comment2) | 与配置属性中 [**高亮（2）** 页面](../../dlg/properties/highlight2/index) 上的 **注释** 群组框 \- **行注释** (2) 文本框相对应。 |
| [`List`](list) | 检索 [`HighlightList` 集合](../highlight_list/index)。 |
| [`QuoteContinue`](quote_continue) | 与配置属性中 [**高亮（2）** 页面](../../dlg/properties/highlight2/index) 上的 **引号内的字符串** 群组框 \- **延续到下一行** 复选框相对应。 |
| [`QuoteDouble`](quote_double) | 与配置属性中 [**高亮（2）** 页面](../../dlg/properties/highlight2/index) 上的 **引号内的字符串** 群组框 \- **双引号** \["..."\] 复选框相对应。 |
| [`QuoteSingle`](quote_single) | 与配置属性中 [**高亮（2）** 页面](../../dlg/properties/highlight2/index) 上的 **引号内的字符串** 群组框 \- **单引号** \['...'\] 复选框相对应。 |
| [`ScriptBegin`](script_begin) | 与配置属性中 [**高亮（2）** 页面](../../dlg/properties/highlight2/index) 上的 **脚本** 群组框 \- **开始** 文本框相对应。 |
| [`ScriptEnd`](script_end) | 与配置属性中 [**高亮（2）** 页面](../../dlg/properties/highlight2/index) 上的 **脚本** 群组框 \- **结束** 文本框相对应。 |
| [`SpecialSyntax`](special_syntax) | 与配置属性中 [**高亮（2）** 页面](../../dlg/properties/highlight2/index) 上的 **特殊语法** 下拉列表框相对应。 |
| [`TagBegin`](tag_begin) | 与配置属性中 [**高亮（1）** 页面](../../dlg/properties/highlight1/index) 上的 **开始标签** 文本框相对应。 |
| [`TagEnd`](tag_end) | 与配置属性中 [**高亮（1）** 页面](../../dlg/properties/highlight1/index) 上的 **结束标签** 文本框相对应。 |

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
