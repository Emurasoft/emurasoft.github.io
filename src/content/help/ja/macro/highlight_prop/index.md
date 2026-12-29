# HighlightProp オブジェクト

このオブジェクトには、構成のプロパティの [\[強調(1)\] ページ](../../dlg/properties/highlight1/index) と [\[強調(2)\] ページ](../../dlg/properties/highlight2/index) の設定が含まれています。取得するには、[`Config` オブジェクト](../config/index)の [`Highlight`](../config/highlight) プロパティを使用します。設定を変更した後は、[`Save` メソッド](../config/save)を呼び出してください。

## プロパティ

| プロパティ | 説明 |
| --- | --- |
| [`AutoCompleteBrackets`](auto_complete_brackets) | 始まりの括弧または引用符を入力した時に、終わりの括弧または引用符を挿入するかどうかを指定します。 |
| [`CommentBegin`](comment_begin) | 1 行または複数行のコメントを開始する文字列を指定します。 |
| [`CommentEnd`](comment_end) | 1 行または複数行のコメントを終了する文字列を指定します。 |
| [`Enabled`](enabled) | [`List`](list) プロパティの単語を強調表示するかどうかを指定します。 |
| [`EscapeCharacter`](escape_character) | 引用符で囲まれた文字列の中で、引用符を通常の文字として扱うために、その前に書く文字を指定します。 |
| [`HighlightCharRef`](highlight_char_ref) | \&copy; などの HTML の文字参照を、アクティブな文字列として扱うかどうかを指定します。 |
| [`HighlightMatchingBrackets`](highlight_matching_brackets) | カーソルが括弧の位置にある時に、対応する括弧を強調表示するかどうかを指定します。 |
| [`HighlightMatchingTag`](highlight_matching_tag) | カーソルが XML または XHTML 文書のタグの中にある時に、対応するタグを強調表示するかどうかを指定します。 |
| [`LineComment1`](line_comment1) | 行末までのコメントを開始する、1 番目の文字列を指定します。 |
| [`LineComment2`](line_comment2) | 行末までのコメントを開始する、2 番目の文字列を指定します。 |
| [`List`](list) | [HighlightList コレクション](../highlight_list/index) を取得します。 |
| [`QuoteContinue`](quote_continue) | 引用符で囲まれた文字列が、次の行に続くことができるかどうかを指定します。 |
| [`QuoteDouble`](quote_double) | 2 重引用符で囲まれた文字列を強調表示するかどうかを指定します。 |
| [`QuoteSingle`](quote_single) | 1 重引用符で囲まれた文字列を強調表示するかどうかを指定します。 |
| [`ScriptBegin`](script_begin) | 文書の中のスクリプトを開始する文字列を指定します。 |
| [`ScriptEnd`](script_end) | 文書の中のスクリプトを終了する文字列を指定します。 |
| [`SpecialSyntax`](special_syntax) | HTML や Markdown などの特別な構文を指定します。 |
| [`TagBegin`](tag_begin) | タグを開始する文字を指定します。 |
| [`TagEnd`](tag_end) | タグを終了する文字を指定します。 |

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
