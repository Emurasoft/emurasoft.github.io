# IndentProp オブジェクト

このオブジェクトには、構成のプロパティの [\[タブ/インデント\] ダイアログ ボックス](../../dlg/properties/general/indent/index) の設定が含まれています。取得するには、[`Config` オブジェクト](../config/index)の [`Indent`](../config/indent) プロパティを使用します。設定を変更した後は、[`Save` メソッド](../config/save)を呼び出してください。

## プロパティ

| プロパティ | 説明 |
| --- | --- |
| [`AutoIndent`](auto_indent) | 新しい行を、前の行と同じインデントで始めるかどうかを指定します。 |
| [`Begin`](begin) | 次の行のインデントを増やす文字を指定します。 |
| [`End`](end) | 行のインデントを減らす文字を指定します。 |
| [`EndOfStatement`](end_of_statement) | ステートメントを終了する文字を指定します。 |
| [`IgnoreAfter`](ignore_after) | 正規表現を指定します。この正規表現に一致する行の後では、インデントは自動的に変更されません。 |
| [`IndentColumns`](indent_columns) | 1 つのインデントの幅を、文字数で指定します。 |
| [`InsertSpaces`](insert_spaces) | Tab キーを押した時に、タブの代わりに空白を挿入するかどうかを指定します。 |
| [`RegExp`](reg_exp) | [`Begin`](begin)、[`End`](end)、[`EndOfStatement`](end_of_statement) プロパティの値が正規表現かどうかを指定します。 |
| [`TabColumns`](tab_columns) | タブの幅を、文字数で指定します。 |
| [`WrapIndent`](wrap_indent) | 折り返した部分を、その行のインデントの位置から始めるかどうかを指定します。 |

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
