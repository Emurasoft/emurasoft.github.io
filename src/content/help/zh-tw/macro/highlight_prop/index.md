# HighlightProp 物件

此物件包含 **組態屬性** 中 [**醒目提示 (1)** 頁面](../../dlg/properties/highlight1/index)和[**醒目提示 (2)** 頁面](../../dlg/properties/highlight2/index) 的設定。若要取得此物件，請使用 [`Config` 物件](../config/index)的 [`Highlight`](../config/highlight) 屬性。變更設定之後，請呼叫 [`Save` 方法](../config/save)。

## 屬性

| 屬性 | 說明 |
| --- | --- |
| [`AutoCompleteBrackets`](auto_complete_brackets) | 與組態屬性中 [**醒目提示 (2)** 頁面](../../dlg/properties/highlight2/index) 上的 **自動完成括弧/引號** 核取方塊相對應。 |
| [`CommentBegin`](comment_begin) | 與組態屬性中 [**醒目提示 (2)** 頁面](../../dlg/properties/highlight2/index) 上的 **註解** 群組方塊 \- **開始** 文字方塊相對應。 |
| [`CommentEnd`](comment_end) | 與組態屬性中 [**醒目提示 (2)** 頁面](../../dlg/properties/highlight2/index) 上的 **註解** 群組方塊 \- **結束** 文字方塊相對應。 |
| [`Enabled`](enabled) | 與組態屬性中 [**醒目提示 (1)** 頁面](../../dlg/properties/highlight1/index) 上的 **啟用關鍵字醒目提示** 核取方塊相對應。 |
| [`EscapeCharacter`](escape_character) | 與組態屬性中 [**醒目提示 (2)** 頁面](../../dlg/properties/highlight2/index) 上的 **引號內的字串** 群組方塊 \- **逸出字元** 文字方塊相對應。 |
| [`HighlightCharRef`](highlight_char_ref) | 與組態屬性中 [**連結** 頁面](../../dlg/properties/link/index) 上 **主動字串** 清單方塊的 **HTML 字元參考** 項目相對應。 |
| [`HighlightMatchingBrackets`](highlight_matching_brackets) | 與組態屬性中 [**醒目提示 (2)** 頁面](../../dlg/properties/highlight2/index) 上的 **醒目提示配對括弧** 核取方塊相對應。 |
| [`HighlightMatchingTag`](highlight_matching_tag) | 與組態屬性中 [**醒目提示 (2)** 頁面](../../dlg/properties/highlight2/index) 上的 **醒目提示配對標籤** 核取方塊相對應。 |
| [`LineComment1`](line_comment1) | 與組態屬性中 [**醒目提示 (2)** 頁面](../../dlg/properties/highlight2/index) 上的 **註解** 群組方塊 \- **行註解** (1) 文字方塊相對應。 |
| [`LineComment2`](line_comment2) | 與組態屬性中 [**醒目提示 (2)** 頁面](../../dlg/properties/highlight2/index) 上的 **註解** 群組方塊 \- **行註解** (2) 文字方塊相對應。 |
| [`List`](list) | 檢索 [`HighlightList` 集合](../highlight_list/index)。 |
| [`QuoteContinue`](quote_continue) | 與組態屬性中 [**醒目提示 (2)** 頁面](../../dlg/properties/highlight2/index) 上的 **引號內的字串** 群組方塊 \- **延續到下一行** 核取方塊相對應。 |
| [`QuoteDouble`](quote_double) | 與組態屬性中 [**醒目提示 (2)** 頁面](../../dlg/properties/highlight2/index) 上的 **引號內的字串** 群組方塊 \- **雙引號** \["..."\] 核取方塊相對應。 |
| [`QuoteSingle`](quote_single) | 與組態屬性中 [**醒目提示 (2)** 頁面](../../dlg/properties/highlight2/index) 上的 **引號內的字串** 群組方塊 \- **單引號** \['...'\] 核取方塊相對應。 |
| [`ScriptBegin`](script_begin) | 與組態屬性中 [**醒目提示 (2)** 頁面](../../dlg/properties/highlight2/index) 上的 **指令碼** 群組方塊 \- **開始** 文字方塊相對應。 |
| [`ScriptEnd`](script_end) | 與組態屬性中 [**醒目提示 (2)** 頁面](../../dlg/properties/highlight2/index) 上的 **指令碼** 群組方塊 \- **結束** 文字方塊相對應。 |
| [`SpecialSyntax`](special_syntax) | 與組態屬性中 [**醒目提示 (2)** 頁面](../../dlg/properties/highlight2/index) 上的 **特殊語法** 下拉清單方塊相對應。 |
| [`TagBegin`](tag_begin) | 與組態屬性中 [**醒目提示 (1)** 頁面](../../dlg/properties/highlight1/index) 上的 **起始標籤** 文字方塊相對應。 |
| [`TagEnd`](tag_end) | 與組態屬性中 [**醒目提示 (1)** 頁面](../../dlg/properties/highlight1/index) 上的 **結束標籤** 文字方塊相對應。 |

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
