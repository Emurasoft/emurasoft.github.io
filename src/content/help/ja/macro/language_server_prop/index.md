# LanguageServerProp オブジェクト

このオブジェクトには、構成のプロパティの [\[言語サーバー\] ページ](../../dlg/properties/language_server/index) の設定が含まれています。取得するには、[`Config` オブジェクト](../config/index)の [`LanguageServer`](../config/language_server) プロパティを使用します。設定を変更した後は、[`Save` メソッド](../config/save)を呼び出してください。

## プロパティ

| プロパティ | 説明 |
| --- | --- |
| [`Enabled`](enabled) | 構成のプロパティの [\[言語サーバー\] ページ](../../dlg/properties/language_server/index) の \[言語サーバー プロトコルを有効にする\] チェック ボックスに相当します。 |
| [`ShowCompletionList`](show_completion_list) | 構成のプロパティの [\[言語サーバー\] ページ](../../dlg/properties/language_server/index) の \[入力候補一覧を表示する\] チェック ボックスに相当します。 |
| [`ShowTooltip`](show_tooltip) | 構成のプロパティの [\[言語サーバー\] ページ](../../dlg/properties/language_server/index) の \[ポイントした時、ツール チップを表示する\] チェック ボックスに相当します。 |
| [`Type`](type) | 構成のプロパティの [\[言語サーバー\] ページ](../../dlg/properties/language_server/index) の \[文書タイプ\] ドロップダウン リスト ボックスに相当します。 |

## 例

### \[JavaScript\]

次の例では、言語サーバーをオフにします。

```javascript
cfg = document.Config;
cfg.LanguageServer.Enabled = false;
cfg.Save();
```

## バージョン

EmEditor Professional Version 23.0 以上で利用できます。

```{toctree}
:hidden:
:maxdepth: 1
enabled
show_tooltip
show_completion_list
type
```
