# HighlightProp オブジェクト

このオブジェクトには、構成のプロパティの [\[強調(1)\] ページ](../../dlg/properties/highlight1/index) と [\[強調(2)\] ページ](../../dlg/properties/highlight2/index) の設定が含まれています。取得するには、[`Config` オブジェクト](../config/index)の [`Highlight`](../config/highlight) プロパティを使用します。設定を変更した後は、[`Save` メソッド](../config/save)を呼び出してください。

## プロパティ

| プロパティ | 説明 |
| --- | --- |
| [`AutoCompleteBrackets`](auto_complete_brackets) | 構成のプロパティの [\[強調(2)\] ページ](../../dlg/properties/highlight2/index) の \[括弧/引用符の自動補完\] チェック ボックスに相当します。 |
| [`CommentBegin`](comment_begin) | 構成のプロパティの [\[強調(2)\] ページ](../../dlg/properties/highlight2/index) の \[コメント\] グループ \- \[開始\] テキスト ボックスに相当します。 |
| [`CommentEnd`](comment_end) | 構成のプロパティの [\[強調(2)\] ページ](../../dlg/properties/highlight2/index) の \[コメント\] グループ \- \[終了\] テキスト ボックスに相当します。 |
| [`Enabled`](enabled) | 構成のプロパティの [\[強調(1)\] ページ](../../dlg/properties/highlight1/index) の \[強調文字列を有効にする\] チェック ボックスに相当します。 |
| [`EscapeCharacter`](escape_character) | 構成のプロパティの [\[強調(2)\] ページ](../../dlg/properties/highlight2/index) の \[引用符に囲まれた文字列\] グループ \- \[エスケープ文字\] テキスト ボックスに相当します。 |
| [`HighlightCharRef`](highlight_char_ref) | 構成のプロパティの [\[リンク\] ページ](../../dlg/properties/link/index) の \[アクティブな文字列\] リスト ボックスの \[HTML文字参照\] 項目に相当します。 |
| [`HighlightMatchingBrackets`](highlight_matching_brackets) | 構成のプロパティの [\[強調(2)\] ページ](../../dlg/properties/highlight2/index) の \[対応する括弧を強調する\] チェック ボックスに相当します。 |
| [`HighlightMatchingTag`](highlight_matching_tag) | 構成のプロパティの [\[強調(2)\] ページ](../../dlg/properties/highlight2/index) の \[対応するタグを強調する\] チェック ボックスに相当します。 |
| [`LineComment1`](line_comment1) | 構成のプロパティの [\[強調(2)\] ページ](../../dlg/properties/highlight2/index) の \[コメント\] グループ \- \[行コメント (1)\] テキスト ボックスに相当します。 |
| [`LineComment2`](line_comment2) | 構成のプロパティの [\[強調(2)\] ページ](../../dlg/properties/highlight2/index) の \[コメント\] グループ \- \[行コメント (2)\] テキスト ボックスに相当します。 |
| [`List`](list) | [HighlightList コレクション](../highlight_list/index) を取得します。 |
| [`QuoteContinue`](quote_continue) | 構成のプロパティの [\[強調(2)\] ページ](../../dlg/properties/highlight2/index) の \[引用符に囲まれた文字列\] グループ \- \[次の行へ続く\] チェック ボックスに相当します。 |
| [`QuoteDouble`](quote_double) | 構成のプロパティの [\[強調(2)\] ページ](../../dlg/properties/highlight2/index) の \[引用符に囲まれた文字列\] グループ \- \[2重引用符\] チェック ボックスに相当します。 |
| [`QuoteSingle`](quote_single) | 構成のプロパティの [\[強調(2)\] ページ](../../dlg/properties/highlight2/index) の \[引用符に囲まれた文字列\] グループ \- \[1重引用符\] チェック ボックスに相当します。 |
| [`ScriptBegin`](script_begin) | 構成のプロパティの [\[強調(2)\] ページ](../../dlg/properties/highlight2/index) の \[スクリプト\] グループ \- \[開始\] テキスト ボックスに相当します。 |
| [`ScriptEnd`](script_end) | 構成のプロパティの [\[強調(2)\] ページ](../../dlg/properties/highlight2/index) の \[スクリプト\] グループ \- \[終了\] テキスト ボックスに相当します。 |
| [`SpecialSyntax`](special_syntax) | 構成のプロパティの [\[強調(2)\] ページ](../../dlg/properties/highlight2/index) の \[特別な構文\] ドロップダウン リスト ボックスに相当します。 |
| [`TagBegin`](tag_begin) | 構成のプロパティの [\[強調(1)\] ページ](../../dlg/properties/highlight1/index) の \[タグ開始\] テキスト ボックスに相当します。 |
| [`TagEnd`](tag_end) | 構成のプロパティの [\[強調(1)\] ページ](../../dlg/properties/highlight1/index) の \[タグ終了\] テキスト ボックスに相当します。 |

## 例

### \[JavaScript\]

次の例では、強調表示する単語を追加します。

```javascript
cfg = document.Config;
cfg.Highlight.Enabled = true;
cfg.Highlight.List.Add( "TODO", 0, true, false, false, true, false, false );
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。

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
