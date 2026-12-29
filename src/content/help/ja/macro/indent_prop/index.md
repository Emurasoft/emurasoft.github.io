# IndentProp オブジェクト

このオブジェクトには、構成のプロパティの [\[タブ/インデント\] ダイアログ ボックス](../../dlg/properties/general/indent/index) の設定が含まれています。取得するには、[`Config` オブジェクト](../config/index)の [`Indent`](../config/indent) プロパティを使用します。設定を変更した後は、[`Save` メソッド](../config/save)を呼び出してください。

## プロパティ

| プロパティ | 説明 |
| --- | --- |
| [`AutoIndent`](auto_indent) | [\[タブ/インデント\] ダイアログ ボックス](../../dlg/properties/general/indent/index) の \[自動インデントを有効にする\] チェック ボックスに相当します。 |
| [`Begin`](begin) | [\[タブ/インデント\] ダイアログ ボックス](../../dlg/properties/general/indent/index) の \[インデント開始\] テキスト ボックスに相当します。 |
| [`End`](end) | [\[タブ/インデント\] ダイアログ ボックス](../../dlg/properties/general/indent/index) の \[インデント終了\] テキスト ボックスに相当します。 |
| [`EndOfStatement`](end_of_statement) | [\[タブ/インデント\] ダイアログ ボックス](../../dlg/properties/general/indent/index) の \[ステートメント終了\] テキスト ボックスに相当します。 |
| [`IgnoreAfter`](ignore_after) | [\[タブ/インデント\] ダイアログ ボックス](../../dlg/properties/general/indent/index) の \[次の行の後は無視 (正規表現)\] テキスト ボックスに相当します。 |
| [`IndentColumns`](indent_columns) | [\[タブ/インデント\] ダイアログ ボックス](../../dlg/properties/general/indent/index) の \[インデントの桁数\] テキスト ボックスに相当します。 |
| [`InsertSpaces`](insert_spaces) | [\[タブ/インデント\] ダイアログ ボックス](../../dlg/properties/general/indent/index) の \[タブの代わりに空白を挿入\] チェック ボックスに相当します。 |
| [`RegExp`](reg_exp) | [\[タブ/インデント\] ダイアログ ボックス](../../dlg/properties/general/indent/index) の \[正規表現を使用する\] チェック ボックスに相当します。 |
| [`TabColumns`](tab_columns) | [\[タブ/インデント\] ダイアログ ボックス](../../dlg/properties/general/indent/index) の \[タブの桁数\] テキスト ボックスに相当します。 |
| [`WrapIndent`](wrap_indent) | [\[タブ/インデント\] ダイアログ ボックス](../../dlg/properties/general/indent/index) の \[折り返しインデント\] チェック ボックスに相当します。 |

## 例

### \[JavaScript\]

次の例では、タブの代わりに 4 つの空白を使用するように設定します。

```javascript
cfg = document.Config;
cfg.Indent.TabColumns = 4;
cfg.Indent.IndentColumns = 4;
cfg.Indent.InsertSpaces = true;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。

```{toctree}
:hidden:
:maxdepth: 1
auto_indent
begin
end
end_of_statement
ignore_after
indent_columns
insert_spaces
reg_exp
tab_columns
wrap_indent
```
