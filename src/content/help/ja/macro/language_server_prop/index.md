# LanguageServerProp オブジェクト

このオブジェクトには、構成のプロパティの [\[言語サーバー\] ページ](../../dlg/properties/language_server/index) の設定が含まれています。取得するには、[`Config` オブジェクト](../config/index)の [`LanguageServer`](../config/language_server) プロパティを使用します。設定を変更した後は、[`Save` メソッド](../config/save)を呼び出してください。

## プロパティ

| プロパティ | 説明 |
| --- | --- |
| [`Enabled`](enabled) | 言語サーバーを使用するかどうかを指定します。 |
| [`ShowCompletionList`](show_completion_list) | 入力中に、言語サーバーからの入力候補一覧を表示するかどうかを指定します。 |
| [`ShowTooltip`](show_tooltip) | マウス ポインターを単語の上に置いた時に、言語サーバーからのツール チップを表示するかどうかを指定します。 |
| [`Type`](type) | 使用する言語サーバーを指定します。 |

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
