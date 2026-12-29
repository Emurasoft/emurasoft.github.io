# SpellProp オブジェクト

このオブジェクトには、構成のプロパティの [\[スペル チェック\] ページ](../../dlg/properties/spell/index) の設定が含まれています。取得するには、[`Config` オブジェクト](../config/index)の [`Spell`](../config/spell) プロパティを使用します。設定を変更した後は、[`Save` メソッド](../config/save)を呼び出してください。

## プロパティ

| プロパティ | 説明 |
| --- | --- |
| [`CamelCase`](camelcase) | 構成のプロパティの [\[スペル チェック\] ページ](../../dlg/properties/spell/index) の \[キャメル ケースに対応\] チェック ボックスに相当します。 |
| [`Comment`](comment) | 構成のプロパティの [\[スペル チェック\] ページ](../../dlg/properties/spell/index) の \[コメント\] チェック ボックスに相当します。 |
| [`DoubleQuotes`](doublequotes) | 構成のプロパティの [\[スペル チェック\] ページ](../../dlg/properties/spell/index) の \[2重引用符で囲まれた文字列\] チェック ボックスに相当します。 |
| [`Enabled`](enabled) | 構成のプロパティの [\[スペル チェック\] ページ](../../dlg/properties/spell/index) の \[スペル チェックを行う\] チェック ボックスに相当します。 |
| [`Highlight`](highlight) | 構成のプロパティの [\[スペル チェック\] ページ](../../dlg/properties/spell/index) の \[強調文字列\] チェック ボックスに相当します。 |
| [`Hyperlink`](hyperlink) | 構成のプロパティの [\[スペル チェック\] ページ](../../dlg/properties/spell/index) の \[ハイパーリンク\] チェック ボックスに相当します。 |
| [`InTag`](intag) | 構成のプロパティの [\[スペル チェック\] ページ](../../dlg/properties/spell/index) の \[タグ\] チェック ボックスに相当します。 |
| [`Quote`](quote) | 構成のプロパティの [\[スペル チェック\] ページ](../../dlg/properties/spell/index) の \[引用マークで始まる行\] チェック ボックスに相当します。 |
| [`Rest`](rest) | 構成のプロパティの [\[スペル チェック\] ページ](../../dlg/properties/spell/index) の \[上記以外\] チェック ボックスに相当します。 |
| [`Script`](script) | 構成のプロパティの [\[スペル チェック\] ページ](../../dlg/properties/spell/index) の \[スクリプト\] チェック ボックスに相当します。 |
| [`SingleQuotes`](singlequotes) | 構成のプロパティの [\[スペル チェック\] ページ](../../dlg/properties/spell/index) の \[1重引用符で囲まれた文字列\] チェック ボックスに相当します。 |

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
