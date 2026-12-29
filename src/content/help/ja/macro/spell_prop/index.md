# SpellProp オブジェクト

このオブジェクトには、構成のプロパティの [\[スペル チェック\] ページ](../../dlg/properties/spell/index) の設定が含まれています。取得するには、[`Config` オブジェクト](../config/index)の [`Spell`](../config/spell) プロパティを使用します。設定を変更した後は、[`Save` メソッド](../config/save)を呼び出してください。

## プロパティ

| プロパティ | 説明 |
| --- | --- |
| [`CamelCase`](camelcase) | 「colorList」のような名前の各部分を、それぞれ 1 つの単語としてスペル チェックを行うかどうかを指定します。 |
| [`Comment`](comment) | コメントのスペル チェックを行うかどうかを指定します。 |
| [`DoubleQuotes`](doublequotes) | 2 重引用符で囲まれた文字列のスペル チェックを行うかどうかを指定します。 |
| [`Enabled`](enabled) | 入力中にスペル チェックを行うかどうかを指定します。 |
| [`Highlight`](highlight) | 強調文字列のスペル チェックを行うかどうかを指定します。 |
| [`Hyperlink`](hyperlink) | リンクのスペル チェックを行うかどうかを指定します。 |
| [`InTag`](intag) | タグの中の文字列のスペル チェックを行うかどうかを指定します。 |
| [`Quote`](quote) | 引用行のスペル チェックを行うかどうかを指定します。 |
| [`Rest`](rest) | そのほかのすべての文字列のスペル チェックを行うかどうかを指定します。 |
| [`Script`](script) | スクリプトのスペル チェックを行うかどうかを指定します。 |
| [`SingleQuotes`](singlequotes) | 1 重引用符で囲まれた文字列のスペル チェックを行うかどうかを指定します。 |

## 例

### \[JavaScript\]

次の例では、コメントの中だけスペル チェックを行うように設定します。

```javascript
cfg = document.Config;
cfg.Spell.Enabled = true;
cfg.Spell.Comment = true;
cfg.Spell.Rest = false;
cfg.Save();
```

## バージョン

EmEditor Professional Version 10.00 以上で利用できます。

```{toctree}
:hidden:
:maxdepth: 1
camelcase
comment
doublequotes
enabled
highlight
hyperlink
intag
quote
rest
script
singlequotes
```
