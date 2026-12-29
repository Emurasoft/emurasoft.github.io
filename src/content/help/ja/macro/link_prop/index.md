# LinkProp オブジェクト

このオブジェクトには、構成のプロパティの [\[リンク\] ページ](../../dlg/properties/link/index) の設定が含まれています。取得するには、[`Config` オブジェクト](../config/index)の [`Link`](../config/link) プロパティを使用します。設定を変更した後は、[`Save` メソッド](../config/save)を呼び出してください。

## プロパティ

| プロパティ | 説明 |
| --- | --- |
| [`DBCharURL`](dbc_har_url) | Web アドレスとメール アドレスに、全角文字を含めることができるかどうかを指定します。 |
| [`DoubleClickOnly`](double_click_only) | リンクなどのアクティブな文字列を、1 回のクリックでは開かないようにするかどうかを指定します。 |
| [`KanaURL`](kana_url) | Web アドレスとメール アドレスに、半角カタカナなど、ASCII 以外の半角文字を含めることができるかどうかを指定します。 |
| [`URLCharacters`](url_characters) | Web アドレスとメール アドレスに含めることができる文字を指定します。 |
| [`URLCharactersNotEnd`](url_characters_not_end) | Web アドレスとメール アドレスの最後の文字にはならない文字を指定します。 |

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
