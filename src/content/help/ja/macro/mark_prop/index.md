# MarkProp オブジェクト

このオブジェクトには、構成のプロパティの [\[記号\] ページ](../../dlg/properties/marks/index) の設定が含まれています。取得するには、[`Config` オブジェクト](../config/index)の [`Mark`](../config/mark) プロパティを使用します。設定を変更した後は、[`Save` メソッド](../config/save)を呼び出してください。

## プロパティ

| プロパティ | 説明 |
| --- | --- |
| [`CrLfDifferent`](cr_lf_different) | CR と LF を異なる記号で表示するかどうかを指定します。 |
| [`ShowControlCharacters`](show_control_characters) | 制御文字を表示するかどうかを指定します。 |
| [`ShowDBSpaces`](show_db_spaces) | 全角空白の記号を表示するかどうかを指定します。 |
| [`ShowEOF`](show_eof) | 文書の末尾に記号を表示するかどうかを指定します。 |
| [`ShowIndentGuides`](show_indent_guides) | インデントの位置を示す縦線を表示するかどうかを指定します。 |
| [`ShowReturns`](show_returns) | 改行コードの記号を表示するかどうかを指定します。 |
| [`ShowSpaces`](show_spaces) | 半角空白の記号を表示するかどうかを指定します。 |
| [`ShowTabs`](show_tabs) | タブの記号を表示するかどうかを指定します。 |
| [`ShowUserDefinedGuides`](show_user_defined_guides) | ユーザーが定義した縦線を表示するかどうかを指定します。 |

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
