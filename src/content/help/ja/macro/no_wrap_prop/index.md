# NoWrapProp オブジェクト

このオブジェクトには、構成のプロパティの [\[分割禁止単語\] ページ](../../dlg/properties/no_wrap/index) の設定が含まれています。取得するには、[`Config` オブジェクト](../config/index)の [`NoWrap`](../config/no_wrap) プロパティを使用します。設定を変更した後は、[`Save` メソッド](../config/save)を呼び出してください。

## プロパティ

| プロパティ | 説明 |
| --- | --- |
| [`Enabled`](enabled) | 構成のプロパティの [\[分割禁止単語\] ページ](../../dlg/properties/no_wrap/index) の \[分割禁止単語の処理を有効にする\] チェック ボックスに相当します。 |
| [`List`](list) | [NoWrapList コレクション](../no_wrap_list/index) を取得します。 |

## 例

### \[JavaScript\]

次の例では、行末で分割しない単語を追加します。

```javascript
cfg = document.Config;
cfg.NoWrap.Enabled = true;
cfg.NoWrap.List.Add( "New York", true );
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。

```{toctree}
:hidden:
:maxdepth: 1
enabled
list
```
