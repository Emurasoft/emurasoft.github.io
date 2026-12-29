# MarkProp オブジェクト

このオブジェクトには、構成のプロパティの [\[記号\] ページ](../../dlg/properties/marks/index) の設定が含まれています。取得するには、[`Config` オブジェクト](../config/index)の [`Mark`](../config/mark) プロパティを使用します。設定を変更した後は、[`Save` メソッド](../config/save)を呼び出してください。

## プロパティ

| プロパティ | 説明 |
| --- | --- |
| [`CrLfDifferent`](cr_lf_different) | 構成のプロパティの [\[記号\] ページ](../../dlg/properties/marks/index) の \[CRとLFを区別して表示\] チェック ボックスに相当します。 |
| [`ShowControlCharacters`](show_control_characters) | 構成のプロパティの [\[記号\] ページ](../../dlg/properties/marks/index) の \[制御文字を表示\] チェック ボックスに相当します。 |
| [`ShowDBSpaces`](show_db_spaces) | 構成のプロパティの [\[記号\] ページ](../../dlg/properties/marks/index) の \[全角空白表示\] チェック ボックスに相当します。 |
| [`ShowEOF`](show_eof) | 構成のプロパティの [\[記号\] ページ](../../dlg/properties/marks/index) の \[EOF表示\] チェック ボックスに相当します。 |
| [`ShowIndentGuides`](show_indent_guides) | 構成のプロパティの [\[記号\] ページ](../../dlg/properties/marks/index) の \[インデント ガイドを表示\] チェック ボックスに相当します。 |
| [`ShowReturns`](show_returns) | 構成のプロパティの [\[記号\] ページ](../../dlg/properties/marks/index) の \[改行コード表示\] チェック ボックスに相当します。 |
| [`ShowSpaces`](show_spaces) | 構成のプロパティの [\[記号\] ページ](../../dlg/properties/marks/index) の \[半角空白表示\] チェック ボックスに相当します。 |
| [`ShowTabs`](show_tabs) | 構成のプロパティの [\[記号\] ページ](../../dlg/properties/marks/index) の \[タブ表示\] チェック ボックスに相当します。 |
| [`ShowUserDefinedGuides`](show_user_defined_guides) | 構成のプロパティの [\[記号\] ページ](../../dlg/properties/marks/index) の \[ユーザー定義ガイドを表示\] チェック ボックスに相当します。 |

## 例

### \[JavaScript\]

次の例では、空白とタブの記号を表示します。

```javascript
cfg = document.Config;
cfg.Mark.ShowSpaces = true;
cfg.Mark.ShowTabs = true;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。

```{toctree}
:hidden:
:maxdepth: 1
cr_lf_different
show_control_characters
show_db_spaces
show_eof
show_indent_guides
show_returns
show_spaces
show_tabs
show_user_defined_guides
```
