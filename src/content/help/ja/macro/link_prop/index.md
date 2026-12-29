# LinkProp オブジェクト

このオブジェクトには、構成のプロパティの [\[リンク\] ページ](../../dlg/properties/link/index) の設定が含まれています。取得するには、[`Config` オブジェクト](../config/index)の [`Link`](../config/link) プロパティを使用します。設定を変更した後は、[`Save` メソッド](../config/save)を呼び出してください。

## プロパティ

| プロパティ | 説明 |
| --- | --- |
| [`DBCharURL`](dbc_har_url) | 構成のプロパティの [\[リンク\] ページ](../../dlg/properties/link/index) の \[URIとメール アドレスに全角Unicode文字を含めることができる\] チェック ボックスに相当します。 |
| [`DoubleClickOnly`](double_click_only) | 構成のプロパティの [\[リンク\] ページ](../../dlg/properties/link/index) の \[ダブル クリックのみ有効\] チェック ボックスに相当します。 |
| [`KanaURL`](kana_url) | 構成のプロパティの [\[リンク\] ページ](../../dlg/properties/link/index) の \[URIとメール アドレスに半角Unicode文字を含めることができる\] チェック ボックスに相当します。 |
| [`URLCharacters`](url_characters) | 構成のプロパティの [\[リンク\] ページ](../../dlg/properties/link/index) の \[認識する文字\] テキスト ボックスに相当します。 |
| [`URLCharactersNotEnd`](url_characters_not_end) | 構成のプロパティの [\[リンク\] ページ](../../dlg/properties/link/index) の \[最後に認識されない文字\] テキスト ボックスに相当します。 |

## 例

### \[JavaScript\]

次の例では、ダブル クリックした場合にだけリンクが開くように設定します。

```javascript
cfg = document.Config;
cfg.Link.DoubleClickOnly = true;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。

```{toctree}
:hidden:
:maxdepth: 1
dbc_har_url
double_click_only
kana_url
url_characters
url_characters_not_end
```
